import type { ContactPayload } from '../../../src/shared/contactSchema.ts';
import { escapeHtml } from './security.ts';

export type EnvGetter = (key: string) => string | undefined;

export interface MailDeliveryResult {
  ok: boolean;
  provider?: 'resend' | 'brevo';
  reason?: 'mailer_not_configured' | 'delivery_failed';
}

function buildPlainTextBody(payload: ContactPayload, origin: string | null): string {
  return [
    'Nuevo mensaje recibido desde DevFolio',
    '----------------------------------------',
    `Remitente: ${payload.email}`,
    `Asunto: ${payload.subject}`,
    `Origen: ${origin ?? 'direct'}`,
    `Fecha UTC: ${new Date().toISOString()}`,
    '',
    'Mensaje:',
    payload.message,
  ].join('\n');
}

function buildHtmlBody(payload: ContactPayload, origin: string | null): string {
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replace(/\r?\n/g, '<br />');
  const safeOrigin = escapeHtml(origin ?? 'direct');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#050912; color:#f1f6fd; padding:24px; border-radius:14px; border:1px solid #163038;">
      <p style="margin:0 0 8px; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#00e599; font-weight:700;">
        DevFolio · Nuevo Mensaje de Contacto
      </p>
      <h2 style="margin:0 0 16px; font-size:20px; color:#ffffff;">${safeSubject}</h2>
      <div style="background:#0a111f; padding:14px 16px; border-radius:10px; border:1px solid #1e293b; margin-bottom:16px;">
        <p style="margin:0 0 6px; font-size:13px; color:#a2b4cc;"><strong>Responder a:</strong> ${safeEmail}</p>
        <p style="margin:0; font-size:12px; color:#7689a6;"><strong>Origen:</strong> ${safeOrigin}</p>
      </div>
      <div style="background:#0a111f; padding:16px; border-radius:10px; border:1px solid #1e293b; line-height:1.6; font-size:14px; color:#e2e8f0;">
        ${safeMessage}
      </div>
    </div>
  `.trim();
}

export async function deliverContactEmail(
  payload: ContactPayload,
  origin: string | null,
  getEnv: EnvGetter,
  fetchImpl: typeof fetch = fetch,
): Promise<MailDeliveryResult> {
  const recipient = getEnv('CONTACT_RECIPIENT_EMAIL')?.trim() || 'o.and871@gmail.com';
  const resendApiKey = getEnv('RESEND_API_KEY')?.trim();
  const brevoApiKey = getEnv('BREVO_API_KEY')?.trim();
  const senderAddress =
    getEnv('CONTACT_SENDER_EMAIL')?.trim() || 'DevFolio Contact <onboarding@resend.dev>';
  const senderName = getEnv('CONTACT_SENDER_NAME')?.trim() || 'DevFolio Contact';

  const subjectLine = `[DevFolio] ${payload.subject}`;
  const textBody = buildPlainTextBody(payload, origin);
  const htmlBody = buildHtmlBody(payload, origin);

  if (resendApiKey) {
    const response = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: senderAddress,
        to: [recipient],
        reply_to: payload.email,
        subject: subjectLine,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      const errorDetail = await response.text().catch(() => '');
      console.error('[contact-mailer] Resend API rejected request', {
        status: response.status,
        detail: errorDetail.slice(0, 300),
      });
      return { ok: false, provider: 'resend', reason: 'delivery_failed' };
    }
    return { ok: true, provider: 'resend' };
  }

  if (brevoApiKey) {
    const senderEmailOnly =
      senderAddress.match(/<([^>]+)>/)?.[1]?.trim() || recipient;

    const response = await fetchImpl('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': brevoApiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmailOnly },
        to: [{ email: recipient }],
        replyTo: { email: payload.email },
        subject: subjectLine,
        textContent: textBody,
        htmlContent: htmlBody,
      }),
    });

    if (!response.ok) {
      const errorDetail = await response.text().catch(() => '');
      console.error('[contact-mailer] Brevo API rejected request', {
        status: response.status,
        detail: errorDetail.slice(0, 300),
      });
      return { ok: false, provider: 'brevo', reason: 'delivery_failed' };
    }
    return { ok: true, provider: 'brevo' };
  }

  return { ok: false, reason: 'mailer_not_configured' };
}
