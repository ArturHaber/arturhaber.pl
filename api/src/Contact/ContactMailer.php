<?php

declare(strict_types=1);

namespace App\Contact;

use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\Email;

final class ContactMailer
{
    private const COPY = [
        'pl' => [
            'subject' => 'Wiadomość z arturhaber.pl od %s',
            'confirmSubject' => 'Potwierdzenie: otrzymałem Twoją wiadomość',
            'confirmBody' => "Cześć %s,\n\ndziękuję za wiadomość. Dotarła do mnie i odpowiem na ten adres e-mail, gdy tylko będę mógł.\n\nTwoja wiadomość:\n\n%s\n\nPozdrawiam\nArtur Haber\nhttps://arturhaber.pl\n\nTo automatyczne potwierdzenie, wysłane po wypełnieniu formularza kontaktowego. Jeśli to nie Ty go wypełniałeś(-aś), zignoruj tę wiadomość.",
        ],
        'en' => [
            'subject' => 'Message from arturhaber.pl by %s',
            'confirmSubject' => 'Confirmation: I received your message',
            'confirmBody' => "Hi %s,\n\nthank you for your message. It reached me and I will reply to this e-mail address as soon as I can.\n\nYour message:\n\n%s\n\nBest regards\nArtur Haber\nhttps://arturhaber.pl\n\nThis is an automatic confirmation sent after the contact form was submitted. If it was not you, please ignore this message.",
        ],
    ];

    public function __construct(private readonly string $defaultRecipient)
    {
    }

    public function send(ContactMessage $contact, string $locale): void
    {
        $dsn = $_ENV['MAILER_DSN'] ?? '';
        $fromAddress = $_ENV['MAIL_FROM_ADDRESS'] ?? '';

        if ($dsn === '' || $fromAddress === '') {
            throw new MailerNotConfiguredException('Set MAILER_DSN and MAIL_FROM_ADDRESS in api/.env.');
        }

        $mailer = new Mailer(Transport::fromDsn($dsn));
        $from = new Address($fromAddress, $_ENV['MAIL_FROM_NAME'] ?? '');
        $to = new Address(($_ENV['MAIL_TO_ADDRESS'] ?? '') ?: $this->defaultRecipient);
        $copy = self::COPY[$locale] ?? self::COPY['pl'];

        $mailer->send(
            (new Email())
                ->from($from)
                ->to($to)
                ->replyTo(new Address($contact->email, $this->singleLine($contact->name)))
                ->subject(sprintf($copy['subject'], $this->singleLine($contact->name)))
                ->text(sprintf("%s\n%s\n\n%s", $this->singleLine($contact->name), $contact->email, $contact->message))
                ->html(MailTemplate::notification($this->singleLine($contact->name), $contact->email, $contact->message, $locale)),
        );

        try {
            $mailer->send(
                (new Email())
                    ->from($from)
                    ->to(new Address($contact->email, $this->singleLine($contact->name)))
                    ->replyTo($to)
                    ->subject($copy['confirmSubject'])
                    ->text(sprintf($copy['confirmBody'], $this->singleLine($contact->name), $contact->message))
                    ->html(MailTemplate::confirmation($this->singleLine($contact->name), $contact->message, $locale)),
            );
        } catch (TransportExceptionInterface $exception) {
            error_log('Confirmation e-mail failed: ' . $exception->getMessage());
        }
    }

    private function singleLine(string $value): string
    {
        return trim((string) preg_replace('/[\r\n]+/', ' ', $value));
    }
}
