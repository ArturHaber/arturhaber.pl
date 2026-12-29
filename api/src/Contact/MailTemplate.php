<?php

declare(strict_types=1);

namespace App\Contact;

final class MailTemplate
{
    private const FONT = "Georgia, 'Times New Roman', serif";
    private const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";

    private const CONFIRMATION_TEMPLATE = <<<'HTML'
<!DOCTYPE html>
<html lang="{{lang}}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>{{title}}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background: #0a0a0c;
      font-family: -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif;
      color: #f1f2f6;
      -webkit-text-size-adjust: 100%;
    }
    table {
      border-spacing: 0;
      border-collapse: collapse;
    }
    img {
      display: block;
      border: 0;
      outline: none;
    }
    a {
      color: inherit;
      text-decoration: none;
    }
    @media only screen and (max-width: 620px) {
      .wrapper {
        width: 100% !important;
      }
      .mobile-padding {
        padding-left: 24px !important;
        padding-right: 24px !important;
      }
      .headline {
        font-size: 42px !important;
        line-height: 1.08 !important;
      }
      .photo-cell {
        padding-top: 32px !important;
      }
      .photo {
        width: 100% !important;
        height: auto !important;
      }
      .mobile-stack {
        display: block !important;
        width: 100% !important;
      }
      .footer-links {
        padding-top: 20px !important;
        text-align: left !important;
      }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:#0a0a0c;">
  <div style="display:none;font-size:1px;color:#0a0a0c;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">
    {{preheader}}
  </div>
  <table role="presentation" width="100%" bgcolor="#0a0a0c" style="background:#0a0a0c;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" class="wrapper" width="600" style="width:600px;max-width:600px;">
          <tr>
            <td class="mobile-padding" style="padding:8px 40px 24px;border-bottom:1px solid #2a2b33;">
              <table role="presentation" width="100%">
                <tr>
                  <td style="font-family:Georgia,'Times New Roman',serif;font-size:24px;color:#f1f2f6;">
                    Artur Haber
                  </td>
                  <td align="right" style="font-size:12px;color:#a1a4b3;">
                    {{badge}}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" style="padding:48px 40px 0;">
              <table role="presentation" width="100%">
                <tr>
                  <td class="mobile-stack" width="62%" valign="middle" style="padding-bottom:40px;">
                    <h1 class="headline" style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:48px;line-height:1.06;letter-spacing:-1px;font-weight:normal;color:#f1f2f6;">
                      {{headline}}
                    </h1>
                    <p style="margin:24px 0 0;font-size:16px;line-height:1.6;color:#a1a4b3;">
                      {{lead}}
                    </p>
                  </td>
                  <td class="mobile-stack photo-cell" width="38%" valign="bottom" align="right">
                    <img class="photo" src="https://arturhaber.pl/img/artur-haber-mail-dark.jpg" width="175" alt="Artur Haber" style="width:175px;height:auto;max-width:100%;">
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" style="padding:0 40px;">
              <table role="presentation" width="100%">
                <tr>
                  <td height="1" bgcolor="#2a2b33" style="font-size:1px;line-height:1px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" style="padding:36px 40px 40px;">
              <h2 style="margin:0 0 16px;font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:normal;color:#f1f2f6;">
                {{nextTitle}}
              </h2>
              <p style="margin:0 0 14px;font-size:16px;line-height:1.7;color:#a1a4b3;">
                {{greeting}}
              </p>
              <p style="margin:0;font-size:16px;line-height:1.7;color:#a1a4b3;">
                {{reply}}
              </p>
              <p style="margin:24px 0 8px;font-size:13px;color:#a1a4b3;">{{messageLabel}}</p>
              <div style="padding-left:14px;border-left:2px solid #2a2b33;font-size:15px;line-height:1.6;color:#a1a4b3;">{{message}}</div>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" bgcolor="#141418" style="padding:28px 40px;background:#141418;">
              <div style="font-size:12px;color:#a1a4b3;margin-bottom:10px;">
                {{regards}}
              </div>
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:28px;color:#f1f2f6;">
                Artur Haber
              </div>
              <div style="font-size:14px;color:#a1a4b3;margin-top:6px;">
                Frontend Developer
              </div>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" style="padding:24px 40px;">
              <table role="presentation" width="100%">
                <tr>
                  <td class="mobile-stack" valign="top" style="font-size:13px;line-height:1.6;color:#a1a4b3;padding-right:16px;">
                    {{notice}}
                  </td>
                  <td class="mobile-stack footer-links" align="right" valign="top" style="font-size:13px;line-height:1.6;white-space:nowrap;">
                    <a href="https://arturhaber.pl" style="color:#93a3ff;text-decoration:underline;">arturhaber.pl</a><span style="color:#2a2b33;">&nbsp;&nbsp;|&nbsp;&nbsp;</span><a href="https://pl.linkedin.com/in/artur-haber-8689391a1" style="color:#93a3ff;text-decoration:underline;">LinkedIn</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="mobile-padding" style="padding:20px 40px;border-top:1px solid #2a2b33;font-size:12px;color:#a1a4b3;">
              © {{year}} Artur Haber
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;

    private const CONFIRMATION = [
        'pl' => [
            'title' => 'Dziękuję za wiadomość — Artur Haber',
            'preheader' => 'Dziękuję za wiadomość. Odpowiem tak szybko, jak to będzie możliwe.',
            'badge' => 'Potwierdzenie',
            'headline' => 'Dziękuję<br>za <i style="color:#93a3ff;">wiadomość.</i>',
            'lead' => 'Twoja wiadomość do mnie dotarła. Teraz moja kolej.',
            'nextTitle' => 'Co dalej?',
            'greeting' => 'Cześć %s! Dzięki za kontakt i poświęcony czas. Otrzymałem Twoją wiadomość i zapoznam się z jej treścią.',
            'reply' => 'Odpowiem na ten adres e-mail tak szybko, jak to będzie możliwe. Do usłyszenia!',
            'messageLabel' => 'Twoja wiadomość:',
            'regards' => 'Pozdrawiam',
            'notice' => 'To automatyczne potwierdzenie.<br>Jeśli to nie Ty wypełniałeś(-aś) formularz, zignoruj tę wiadomość.',
        ],
        'en' => [
            'title' => 'Thank you for your message — Artur Haber',
            'preheader' => 'Thank you for your message. I will reply as soon as I can.',
            'badge' => 'Confirmation',
            'headline' => 'Thank you<br>for your <i style="color:#93a3ff;">message.</i>',
            'lead' => 'Your message reached me. Now it is my turn.',
            'nextTitle' => 'What next?',
            'greeting' => 'Hi %s! Thanks for getting in touch and for your time. I received your message and will read it carefully.',
            'reply' => 'I will reply to this e-mail address as soon as I can. Talk soon!',
            'messageLabel' => 'Your message:',
            'regards' => 'Best regards',
            'notice' => 'This is an automatic confirmation.<br>If it was not you who filled in the form, please ignore this message.',
        ],
    ];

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
        $copy = self::CONFIRMATION[$locale] ?? self::CONFIRMATION['pl'];
        $copy['greeting'] = sprintf($copy['greeting'], self::e($name));

        $replacements = ['{{lang}}' => isset(self::CONFIRMATION[$locale]) ? $locale : 'pl', '{{year}}' => date('Y'), '{{message}}' => nl2br(self::e($message), false)];

        foreach ($copy as $key => $value) {
            $replacements['{{' . $key . '}}'] = $value;
        }

        return strtr(self::CONFIRMATION_TEMPLATE, $replacements);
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
