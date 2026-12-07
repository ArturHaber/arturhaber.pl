import type { ContactMessage } from "../types/contact";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export class MailerNotConfiguredError extends Error {
  constructor() {
    super(
      "Mailer is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.",
    );
    this.name = "MailerNotConfiguredError";
  }
}

export class MailerError extends Error {
  constructor(
    readonly status: number,
    detail: string,
  ) {
    super(`Mailer request failed (${status}): ${detail}`);
    this.name = "MailerError";
  }
}

export async function sendContactMessage(
  { name, email, message }: ContactMessage,
  recipient: string,
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new MailerNotConfiguredError();
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [process.env.CONTACT_TO_EMAIL || recipient],
      reply_to: email,
      subject: `Wiadomość z arturhaber.pl od ${name}`,
      text: `Imię i nazwisko: ${name}\nE-mail: ${email}\n\n${message}`,
    }),
  });

  if (!response.ok) {
    throw new MailerError(
      response.status,
      (await response.text()).slice(0, 200),
    );
  }
}
