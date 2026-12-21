const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();

export const isContactFormConfigured = accessKey.length > 0;

/**
 * The only error text this module ever produces. The form shows its own
 * fixed wording and never relays what the Web3Forms server says (that text
 * can name internal causes such as an invalid or disabled access key).
 */
const SEND_FAILED = 'The message could not be sent.';

export interface ContactMessage {
  name: string;
  email: string;
  purpose?: string;
  message: string;
}

/**
 * Sends a contact message through Web3Forms, which forwards it to the
 * portfolio inbox. The access key is public by design and safe to ship.
 *
 * Every check in the form (validation, hidden honeypot field, arithmetic
 * question, minimum time before submitting, local rate limit) runs in the
 * visitor's browser and can be bypassed by anyone who posts directly to
 * Web3Forms. They only help real visitors and filter lazy bots. The actual
 * spam and abuse filtering is done by Web3Forms on its servers.
 */
export async function sendContactMessage({ name, email, purpose, message }: ContactMessage): Promise<void> {
  if (!accessKey) {
    throw new Error(SEND_FAILED);
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      purpose: purpose || 'General enquiry',
      message,
      subject: `[${purpose || 'Enquiry'}] Portfolio message from ${name}`,
      from_name: 'amitabhroy.bd',
      replyto: email,
      botcheck: '',
    }),
  });

  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;

  if (!response.ok || !result?.success) {
    throw new Error(SEND_FAILED);
  }
}
