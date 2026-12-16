import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { handleContactRequest } from '../../netlify/functions/contact.mts';
import { resetRateLimiterForTests } from '../../netlify/functions/lib/security.ts';

function createEnv(values: Record<string, string | undefined>) {
  return (key: string) => values[key];
}

function makeContactRequest(
  body: unknown,
  options: {
    method?: string;
    origin?: string;
    rawText?: string;
  } = {},
): Request {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (options.origin) {
    headers.Origin = options.origin;
  }

  return new Request('https://devfolio.netlify.app/api/contact', {
    method: options.method ?? 'POST',
    headers,
    body:
      options.method === 'OPTIONS' || options.method === 'GET'
        ? undefined
        : options.rawText ?? JSON.stringify(body),
  });
}

describe('Netlify Serverless Contact Function (Stage 3–7 Verification)', () => {
  beforeEach(() => {
    resetRateLimiterForTests();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('allows CORS preflight strictly for allowed GitHub Pages & localhost origins', async () => {
    const allowedReq = makeContactRequest(null, {
      method: 'OPTIONS',
      origin: 'https://anderson-oloroso.github.io',
    });
    const allowedRes = await handleContactRequest(allowedReq, {
      getEnv: createEnv({}),
    });
    expect(allowedRes.status).toBe(204);
    expect(allowedRes.headers.get('Access-Control-Allow-Origin')).toBe(
      'https://anderson-oloroso.github.io',
    );

    const untrustedReq = makeContactRequest(null, {
      method: 'OPTIONS',
      origin: 'https://untrusted-origin.example',
    });
    const untrustedRes = await handleContactRequest(untrustedReq, {
      getEnv: createEnv({}),
    });
    expect(untrustedRes.status).toBe(204);
    expect(untrustedRes.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });

  it('rejects non-POST methods, oversized bodies, malformed JSON, invalid emails, and CRLF injection', async () => {
    const getRes = await handleContactRequest(
      makeContactRequest(null, { method: 'GET' }),
      { getEnv: createEnv({}), clientIp: '10.0.0.1' },
    );
    expect(getRes.status).toBe(405);

    const hugeMessage = 'a'.repeat(17 * 1024);
    const hugeRes = await handleContactRequest(
      makeContactRequest(null, { rawText: hugeMessage }),
      { getEnv: createEnv({}), clientIp: '10.0.0.2' },
    );
    expect(hugeRes.status).toBe(413);

    const badJsonRes = await handleContactRequest(
      makeContactRequest(null, { rawText: '{invalid-json' }),
      { getEnv: createEnv({}), clientIp: '10.0.0.3' },
    );
    expect(badJsonRes.status).toBe(400);

    const badEmailRes = await handleContactRequest(
      makeContactRequest({
        email: 'correo-mal-escrito',
        subject: 'Consulta técnica',
        message: 'Mensaje suficientemente largo para pasar longitud mínima.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({}),
        nowMs: () => 1_005_000,
        clientIp: '10.0.0.4',
      },
    );
    const badEmailBody = await badEmailRes.json();
    expect(badEmailRes.status).toBe(400);
    expect(badEmailBody).toMatchObject({
      ok: false,
      field: 'email',
      code: 'email_invalid',
    });

    const crlfRes = await handleContactRequest(
      makeContactRequest({
        email: 'recruiter@company.com',
        subject: "Oferta\r\nBcc: evil@attacker.example",
        message: 'Mensaje de prueba con inyección CRLF en asunto.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({}),
        nowMs: () => 1_005_000,
        clientIp: '10.0.0.5',
      },
    );
    const crlfBody = await crlfRes.json();
    expect(crlfRes.status).toBe(400);
    expect(crlfBody.field).toBe('subject');
  });

  it('blocks honeypot spam bots and sub-1.8s automated bursts without calling mail provider', async () => {
    const fetchSpy = vi.fn();

    const honeypotRes = await handleContactRequest(
      makeContactRequest({
        email: 'bot@spam.example',
        subject: 'Automated Pitch',
        message: 'This automated bot filled the invisible honeypot field.',
        companyWebsite: 'https://spam-link.example',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({ RESEND_API_KEY: 're_test_123' }),
        fetchImpl: fetchSpy as unknown as typeof fetch,
        nowMs: () => 1_005_000,
        clientIp: '10.0.0.10',
      },
    );
    expect(honeypotRes.status).toBe(400);
    expect(await honeypotRes.json()).toMatchObject({
      ok: false,
      code: 'spam_detected',
    });

    const fastBotRes = await handleContactRequest(
      makeContactRequest({
        email: 'fast@bot.example',
        subject: 'Instant Submit',
        message: 'Submitted within 300ms of mounting the form element.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({ RESEND_API_KEY: 're_test_123' }),
        fetchImpl: fetchSpy as unknown as typeof fetch,
        nowMs: () => 1_000_300,
        clientIp: '10.0.0.11',
      },
    );
    expect(fastBotRes.status).toBe(400);
    expect(await fastBotRes.json()).toMatchObject({
      ok: false,
      code: 'spam_detected',
    });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('enforces per-IP sliding-window rate limiting after 5 requests within 10 minutes', async () => {
    const env = createEnv({ RESEND_API_KEY: 're_test_123' });
    const mockFetch = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));

    for (let i = 0; i < 5; i += 1) {
      const res = await handleContactRequest(
        makeContactRequest({
          email: 'human@company.com',
          subject: `Consulta válida #${i + 1}`,
          message: 'Mensaje legítimo enviado con tiempo humano normal.',
          companyWebsite: '',
          formLoadedAt: 1_000_000,
        }),
        {
          getEnv: env,
          fetchImpl: mockFetch as unknown as typeof fetch,
          nowMs: () => 1_005_000 + i * 1000,
          clientIp: '203.0.113.99',
        },
      );
      expect(res.status).toBe(200);
    }

    const blockedRes = await handleContactRequest(
      makeContactRequest({
        email: 'human@company.com',
        subject: 'Sexto intento consecutivo',
        message: 'Este sexto intento debe ser bloqueado por rate limit.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: env,
        fetchImpl: mockFetch as unknown as typeof fetch,
        nowMs: () => 1_012_000,
        clientIp: '203.0.113.99',
      },
    );
    expect(blockedRes.status).toBe(429);
    expect(Number(blockedRes.headers.get('Retry-After'))).toBeGreaterThan(0);
    expect(await blockedRes.json()).toMatchObject({
      ok: false,
      code: 'rate_limited',
    });
  });

  it('returns 503 when server email secrets are missing and dispatches sanitized Resend/Brevo payloads when configured', async () => {
    const unconfiguredRes = await handleContactRequest(
      makeContactRequest({
        email: 'client@example.com',
        subject: 'Cotización arquitectura',
        message: 'Necesitamos revisar arquitectura backend en Node.js y PostgreSQL.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({}),
        nowMs: () => 1_004_000,
        clientIp: '10.0.0.20',
      },
    );
    expect(unconfiguredRes.status).toBe(503);
    expect(await unconfiguredRes.json()).toMatchObject({
      ok: false,
      code: 'mailer_not_configured',
    });

    // Resend HTTPS API dispatch + HTML escaping check
    const resendFetch = vi.fn().mockResolvedValue(new Response('{"id":"msg_1"}', { status: 200 }));
    const resendRes = await handleContactRequest(
      makeContactRequest(
        {
          email: 'hiring@techcorp.com',
          subject: 'Senior Backend & <script>alert(1)</script>',
          message: 'Hola Henrik,\n¿Tienes disponibilidad para conversar sobre una posición Backend?',
          companyWebsite: '',
          formLoadedAt: 1_000_000,
        },
        { origin: 'https://anderson-oloroso.github.io' },
      ),
      {
        getEnv: createEnv({
          RESEND_API_KEY: 're_live_secret_token',
          CONTACT_RECIPIENT_EMAIL: 'o.and871@gmail.com',
        }),
        fetchImpl: resendFetch as unknown as typeof fetch,
        nowMs: () => 1_005_000,
        clientIp: '10.0.0.21',
      },
    );
    expect(resendRes.status).toBe(200);
    expect(await resendRes.json()).toEqual({ ok: true, code: 'sent' });
    expect(resendFetch).toHaveBeenCalledTimes(1);

    const [resendUrl, resendInit] = resendFetch.mock.calls[0] as [string, RequestInit];
    expect(resendUrl).toBe('https://api.resend.com/emails');
    const sentResendPayload = JSON.parse(String(resendInit.body)) as {
      to: string[];
      reply_to: string;
      html: string;
    };
    expect(sentResendPayload.to).toEqual(['o.and871@gmail.com']);
    expect(sentResendPayload.reply_to).toBe('hiring@techcorp.com');
    expect(sentResendPayload.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(sentResendPayload.html).not.toContain('<script>');

    // Brevo HTTPS API dispatch fallback when RESEND_API_KEY is unset
    const brevoFetch = vi.fn().mockResolvedValue(new Response('{"messageId":"1"}', { status: 201 }));
    const brevoRes = await handleContactRequest(
      makeContactRequest({
        email: 'partner@studio.dev',
        subject: 'Integración Brevo',
        message: 'Probando entrega segura mediante la API v3 de Brevo desde Netlify.',
        companyWebsite: '',
        formLoadedAt: 1_000_000,
      }),
      {
        getEnv: createEnv({
          BREVO_API_KEY: 'test-brevo-api-key',
          CONTACT_RECIPIENT_EMAIL: 'o.and871@gmail.com',
        }),
        fetchImpl: brevoFetch as unknown as typeof fetch,
        nowMs: () => 1_005_000,
        clientIp: '10.0.0.22',
      },
    );
    expect(brevoRes.status).toBe(200);
    const [brevoUrl, brevoInit] = brevoFetch.mock.calls[0] as [string, RequestInit];
    expect(brevoUrl).toBe('https://api.brevo.com/v3/smtp/email');
    expect((brevoInit.headers as Record<string, string>)['api-key']).toBe('test-brevo-api-key');
  });

  it('falls back to process.env when default Netlify.env.get returns undefined', async () => {
    const prevKey = process.env.RESEND_API_KEY;
    process.env.RESEND_API_KEY = 're_from_process_env';
    const resendFetch = vi.fn().mockResolvedValue(new Response('{"id":"msg_2"}', { status: 200 }));

    try {
      const res = await handleContactRequest(
        makeContactRequest({
          email: 'envcheck@company.com',
          subject: 'Netlify Fallback Check',
          message: 'Testing process.env fallback when Netlify.env.get is unavailable.',
          companyWebsite: '',
          formLoadedAt: 1_000_000,
        }),
        {
          fetchImpl: resendFetch as unknown as typeof fetch,
          nowMs: () => 1_005_000,
          clientIp: '10.0.0.29',
        },
      );
      expect(res.status).toBe(200);
      expect(resendFetch).toHaveBeenCalledTimes(1);
    } finally {
      if (prevKey === undefined) {
        delete process.env.RESEND_API_KEY;
      } else {
        process.env.RESEND_API_KEY = prevKey;
      }
    }
  });
});
