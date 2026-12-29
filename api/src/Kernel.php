<?php

declare(strict_types=1);

namespace App;

use App\Contact\ContactMailer;
use App\Contact\ContactMessage;
use App\Contact\MailerNotConfiguredException;
use App\Contact\RecaptchaVerifier;
use App\Content\ContentException;
use App\Content\YamlContent;
use App\Http\JsonResponse;
use App\Repository\ContactRepository;
use App\Repository\EmployersRepository;
use App\Repository\ExperienceRepository;
use App\Repository\ProfileRepository;
use App\Repository\SkillsRepository;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;

final class Kernel
{
    private const MAX_BODY_BYTES = 16384;

    private array $routes;

    private ContactRepository $contact;

    public function __construct(string $contentDirectory)
    {
        $content = new YamlContent($contentDirectory);
        $this->contact = new ContactRepository($content);

        $this->routes = [
            '/api/profile' => (new ProfileRepository($content))->find(...),
            '/api/skills' => (new SkillsRepository($content))->find(...),
            '/api/experience' => (new ExperienceRepository($content))->find(...),
            '/api/employers' => (new EmployersRepository($content))->find(...),
            '/api/contact' => $this->contact->find(...),
        ];
    }

    public function handle(string $method, string $uri, array $query): never
    {
        $path = rtrim((string) parse_url($uri, PHP_URL_PATH), '/') ?: '/';

        if (!isset($this->routes[$path])) {
            JsonResponse::error(404, 'Not Found', sprintf('No endpoint at %s.', $path));
        }

        if ($method === 'POST' && $path === '/api/contact') {
            $this->submitContact();
        }

        if ($method !== 'GET' && $method !== 'HEAD') {
            header('Allow: ' . ($path === '/api/contact' ? 'GET, HEAD, POST' : 'GET, HEAD'));
            JsonResponse::error(405, 'Method Not Allowed', 'Only GET is supported.');
        }

        $locale = $query['locale'] ?? Locale::DEFAULT;

        if (!Locale::isSupported($locale)) {
            JsonResponse::error(400, 'Unsupported locale', sprintf('Supported locales: %s.', implode(', ', Locale::SUPPORTED)));
        }

        try {
            JsonResponse::success($this->routes[$path]($locale));
        } catch (ContentException $exception) {
            error_log($exception->getMessage());
            JsonResponse::error(500, 'Internal Server Error', 'Failed to load data.');
        }
    }

    private function submitContact(): never
    {
        $raw = file_get_contents('php://input', false, null, 0, self::MAX_BODY_BYTES + 1);

        if (strlen((string) $raw) > self::MAX_BODY_BYTES) {
            JsonResponse::error(413, 'Payload Too Large', 'The message is too large.');
        }

        $input = json_decode((string) $raw, true);

        if (!is_array($input)) {
            JsonResponse::error(400, 'Bad Request', 'Request body must be valid JSON.');
        }

        if (!empty($input['website'])) {
            JsonResponse::created(['sent' => true]);
        }

        $recaptcha = new RecaptchaVerifier();

        if ($recaptcha->isEnabled() && !$recaptcha->verify($input['recaptchaToken'] ?? null, $_SERVER['REMOTE_ADDR'] ?? null)) {
            JsonResponse::error(403, 'Forbidden', 'reCAPTCHA verification failed.');
        }

        [$message, $violations] = ContactMessage::fromInput($input);

        if (($input['consent'] ?? false) !== true) {
            $violations[] = ['field' => 'consent', 'code' => 'required'];
            $message = null;
        }

        if ($message === null) {
            JsonResponse::error(422, 'Unprocessable Content', 'Some fields are invalid.', $violations);
        }

        $locale = Locale::isSupported($input['locale'] ?? null) ? $input['locale'] : Locale::DEFAULT;

        try {
            (new ContactMailer($this->contact->find($locale)['email']))->send($message, $locale);
        } catch (MailerNotConfiguredException $exception) {
            error_log($exception->getMessage());
            JsonResponse::error(503, 'Service Unavailable', 'The contact form is not configured yet.');
        } catch (TransportExceptionInterface $exception) {
            error_log('Contact e-mail failed: ' . $exception->getMessage());
            JsonResponse::error(502, 'Bad Gateway', 'The message could not be delivered.');
        }

        JsonResponse::created(['sent' => true]);
    }
}
