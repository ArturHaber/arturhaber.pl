<?php

declare(strict_types=1);

namespace App\Contact;

final class MailTemplate
{
    private const INK = '#0a0a0f';
    private const MUTED = '#5b5f6e';
    private const LINE = '#e3e4ea';
    private const ACCENT = '#2f4bff';
    private const SERIF = "Georgia, 'Times New Roman', serif";
    private const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

    public static function notification(string $name, string $email, string $message, string $locale): string
    {
        $pl = $locale !== 'en';
        $eyebrow = $pl ? 'Nowa wiadomość' : 'New message';
        $heading = $pl ? 'Ktoś napisał przez formularz' : 'Someone wrote via the form';
        $from = $pl ? 'Od' : 'From';
        $mail = 'E-mail';
        $text = $pl ? 'Wiadomość' : 'Message';
        $button = $pl ? 'Odpowiedz' : 'Reply';
        $note = $pl ? 'Możesz też odpowiedzieć na tego maila, odpowiedź trafi do nadawcy.' : 'You can also reply to this e-mail, the reply goes to the sender.';

        $safeName = self::e($name);
        $safeEmail = self::e($email);

        $body = <<<HTML
<h1 style="margin:0 0 28px;font-family:%SERIF%;font-weight:400;font-size:30px;line-height:1.15;color:%INK%;">{$heading}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-family:%SANS%;font-size:15px;color:%INK%;">
  <tr>
    <td style="padding:12px 0;border-top:1px solid %LINE%;width:90px;color:%MUTED%;font-size:12px;letter-spacing:.08em;text-transform:uppercase;">{$from}</td>
    <td style="padding:12px 0;border-top:1px solid %LINE%;">{$safeName}</td>
  </tr>
  <tr>
    <td style="padding:12px 0;border-top:1px solid %LINE%;border-bottom:1px solid %LINE%;color:%MUTED%;font-size:12px;letter-spacing:.08em;text-transform:uppercase;">{$mail}</td>
    <td style="padding:12px 0;border-top:1px solid %LINE%;border-bottom:1px solid %LINE%;"><a href="mailto:{$safeEmail}" style="color:%ACCENT%;text-decoration:none;">{$safeEmail}</a></td>
  </tr>
</table>
<p style="margin:28px 0 10px;font-family:%SANS%;color:%MUTED%;font-size:12px;letter-spacing:.08em;text-transform:uppercase;">{$text}</p>
HTML;

        $body .= self::quote($message);
        $body .= self::button("mailto:{$safeEmail}", $button);
        $body .= '<p style="margin:24px 0 0;font-family:%SANS%;font-size:13px;color:%MUTED%;">' . $note . '</p>';

        return self::layout($eyebrow, $body, '');
    }

    public static function confirmation(string $name, string $message, string $locale): string
    {
        $pl = $locale !== 'en';
        $eyebrow = $pl ? 'Potwierdzenie' : 'Confirmation';
        $heading = sprintf($pl ? 'Cześć %s, dziękuję za wiadomość' : 'Hi %s, thank you for your message', self::e($name));
        $lead = $pl
            ? 'Dotarła do mnie i odpowiem na ten adres e-mail, gdy tylko będę mógł.'
            : 'It reached me and I will reply to this e-mail address as soon as I can.';
        $label = $pl ? 'Twoja wiadomość' : 'Your message';
        $regards = $pl ? 'Pozdrawiam' : 'Best regards';
        $footer = $pl
            ? 'To automatyczne potwierdzenie, wysłane po wypełnieniu formularza kontaktowego. Jeśli to nie Ty go wypełniałeś(-aś), zignoruj tę wiadomość.'
            : 'This is an automatic confirmation sent after the contact form was submitted. If it was not you, please ignore this message.';

        $body = '<h1 style="margin:0 0 16px;font-family:%SERIF%;font-weight:400;font-size:30px;line-height:1.15;color:%INK%;">' . $heading . '</h1>'
            . '<p style="margin:0 0 28px;font-family:%SANS%;font-size:16px;line-height:1.6;color:%MUTED%;">' . $lead . '</p>'
            . '<p style="margin:0 0 10px;font-family:%SANS%;color:%MUTED%;font-size:12px;letter-spacing:.08em;text-transform:uppercase;">' . $label . '</p>'
            . self::quote($message)
            . '<p style="margin:32px 0 0;font-family:%SANS%;font-size:15px;line-height:1.6;color:%INK%;">' . $regards . '<br><span style="font-family:%SERIF%;font-size:20px;">Artur Haber</span><br><a href="https://arturhaber.pl" style="color:%ACCENT%;text-decoration:none;font-size:14px;">arturhaber.pl</a></p>';

        return self::layout($eyebrow, $body, $footer);
    }

    private static function quote(string $message): string
    {
        return '<div style="border-left:3px solid %ACCENT%;background:#f6f7fb;padding:16px 20px;font-family:%SANS%;font-size:15px;line-height:1.65;color:%INK%;">'
            . nl2br(self::e($message), false)
            . '</div>';
    }

    private static function button(string $href, string $label): string
    {
        return '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr><td style="background:%INK%;border-radius:999px;">'
            . '<a href="' . $href . '" style="display:inline-block;padding:14px 28px;font-family:%SANS%;font-size:15px;color:#ffffff;text-decoration:none;">' . $label . ' &rarr;</a>'
            . '</td></tr></table>';
    }

    private static function layout(string $eyebrow, string $body, string $footer): string
    {
        $footerHtml = $footer === ''
            ? ''
            : '<tr><td style="padding:20px 40px 0;font-family:%SANS%;font-size:12px;line-height:1.6;color:%MUTED%;text-align:center;">' . $footer . '</td></tr>';

        $html = <<<HTML
<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>Artur Haber</title>
</head>
<body style="margin:0;padding:0;background:#eceef4;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eceef4;">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
        <tr>
          <td style="background:%INK%;border-radius:16px 16px 0 0;padding:28px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="font-family:%SERIF%;font-size:24px;color:#ffffff;">Artur Haber</td>
                <td align="right" style="font-family:%SANS%;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#aab4ff;">{$eyebrow}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="background:#ffffff;border-radius:0 0 16px 16px;padding:40px;border-top:3px solid %ACCENT%;">
            {$body}
          </td>
        </tr>
        {$footerHtml}
        <tr>
          <td style="padding:16px 40px 0;font-family:%SANS%;font-size:12px;color:%MUTED%;text-align:center;">Artur Haber &middot; Frontend Developer &middot; arturhaber.pl</td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>
HTML;

        return strtr($html, [
            '%INK%' => self::INK,
            '%MUTED%' => self::MUTED,
            '%LINE%' => self::LINE,
            '%ACCENT%' => self::ACCENT,
            '%SERIF%' => self::SERIF,
            '%SANS%' => self::SANS,
        ]);
    }

    private static function e(string $value): string
    {
        return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }
}
