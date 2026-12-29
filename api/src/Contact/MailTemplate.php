<?php

declare(strict_types=1);

namespace App\Contact;

final class MailTemplate
{
    private const FONT = "Georgia, 'Times New Roman', serif";
    private const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

    public static function notification(string $name, string $email, string $message, string $locale): string
    {
        $pl = $locale !== 'en';
        $safeName = self::e($name);
        $safeEmail = self::e($email);

        $body = '<p style="margin:0 0 4px;font-size:13px;color:#777;">' . ($pl ? 'Wiadomość z formularza na arturhaber.pl' : 'Message from the arturhaber.pl contact form') . '</p>'
            . '<p style="margin:0 0 24px;font-size:20px;font-family:' . self::FONT . ';">' . $safeName
            . ' <span style="font-size:15px;font-family:' . self::SANS . ';"><a href="mailto:' . $safeEmail . '" style="color:#1a3bd1;">' . $safeEmail . '</a></span></p>'
            . '<div style="font-size:16px;line-height:1.6;">' . nl2br(self::e($message), false) . '</div>'
            . '<p style="margin:32px 0 0;font-size:14px;color:#777;">'
            . ($pl ? 'Żeby odpisać, wystarczy odpowiedzieć na tę wiadomość.' : 'To reply, just answer this e-mail.')
            . '</p>';

        return self::layout($body);
    }

    public static function confirmation(string $name, string $message, string $locale): string
    {
        $pl = $locale !== 'en';
        $greeting = sprintf($pl ? 'Cześć %s,' : 'Hi %s,', self::e($name));
        $lead = $pl
            ? 'dziękuję za wiadomość. Dotarła do mnie, odpowiem na ten adres, gdy tylko będę mógł.'
            : 'thank you for your message. It reached me and I will reply to this address as soon as I can.';
        $label = $pl ? 'Twoja wiadomość:' : 'Your message:';
        $regards = $pl ? 'Pozdrawiam' : 'Best regards';
        $footer = $pl
            ? 'To automatyczne potwierdzenie po wypełnieniu formularza kontaktowego. Jeśli to nie Ty go wypełniałeś(-aś), zignoruj tę wiadomość.'
            : 'This is an automatic confirmation after the contact form was submitted. If it was not you, please ignore this message.';

        $body = '<p style="margin:0 0 16px;font-size:16px;line-height:1.6;">' . $greeting . '</p>'
            . '<p style="margin:0 0 24px;font-size:16px;line-height:1.6;">' . $lead . '</p>'
            . '<p style="margin:0 0 8px;font-size:13px;color:#777;">' . $label . '</p>'
            . '<div style="margin:0 0 32px;padding-left:14px;border-left:2px solid #ccc;font-size:15px;line-height:1.6;color:#555;">' . nl2br(self::e($message), false) . '</div>'
            . '<p style="margin:0 0 12px;font-size:16px;line-height:1.6;">' . $regards . '</p>'
            . '<table role="presentation" cellpadding="0" cellspacing="0"><tr>'
            . '<td style="padding-right:14px;"><img src="https://arturhaber.pl/img/artur-haber-mail.jpg" width="64" height="64" alt="Artur Haber" style="display:block;width:64px;height:64px;border-radius:50%;"></td>'
            . '<td style="font-size:14px;line-height:1.5;"><span style="font-family:' . self::FONT . ';font-size:18px;">Artur Haber</span><br><span style="color:#777;">Frontend Developer</span><br><a href="https://arturhaber.pl" style="color:#1a3bd1;text-decoration:none;">arturhaber.pl</a></td>'
            . '</tr></table>'
            . '<p style="margin:40px 0 0;font-size:12px;line-height:1.5;color:#999;">' . $footer . '</p>';

        return self::layout($body);
    }

    private static function layout(string $body): string
    {
        return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>'
            . '<body style="margin:0;padding:0;background:#ffffff;">'
            . '<div style="max-width:560px;margin:0 auto;padding:32px 20px;font-family:' . self::SANS . ';color:#1a1a1a;">'
            . $body
            . '</div></body></html>';
    }

    private static function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
