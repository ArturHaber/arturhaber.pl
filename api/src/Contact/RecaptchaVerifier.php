<?php

declare(strict_types=1);

namespace App\Contact;

final class RecaptchaVerifier
{
    private const ENDPOINT = 'https://www.google.com/recaptcha/api/siteverify';
    private const ACTION = 'contact';

    public function isEnabled(): bool
    {
        return ($_ENV['RECAPTCHA_SECRET_KEY'] ?? '') !== '';
    }

    public function verify(?string $token, ?string $remoteIp): bool
    {
        if (!is_string($token) || $token === '' || strlen($token) > 4096) {
            return false;
        }

        $context = stream_context_create(['http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/x-www-form-urlencoded',
            'content' => http_build_query(array_filter([
                'secret' => $_ENV['RECAPTCHA_SECRET_KEY'],
                'response' => $token,
                'remoteip' => $remoteIp,
            ])),
            'timeout' => 5,
        ]]);

        $raw = @file_get_contents(self::ENDPOINT, false, $context);
        $result = is_string($raw) ? json_decode($raw, true) : null;

        if (!is_array($result) || empty($result['success'])) {
            return false;
        }

        $minScore = (float) (($_ENV['RECAPTCHA_MIN_SCORE'] ?? '') ?: 0.5);

        return ($result['action'] ?? null) === self::ACTION && (float) ($result['score'] ?? 0) >= $minScore;
    }
}
