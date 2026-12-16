import type { Config, Context } from '@netlify/functions';
import {
  CONTACT_LIMITS,
  ContactPayloadSchema,
  type ContactApiResponse,
  type ContactErrorCode,
} from '../../src/shared/contactSchema.ts';
import { deliverContactEmail, type EnvGetter } from './lib/mailer.ts';
import { buildResponseHeaders, checkRateLimit } from './lib/security.ts';

export interface ContactHandlerDeps {
  getEnv?: EnvGetter;
  fetchImpl?: typeof fetch;
  nowMs?: () => number;
  clientIp?: string;
  siteUrl?: string;
}

function defaultGetEnv(key: string): string | undefined {
  if (typeof Netlify !== 'undefined' && typeof Netlify.env?.get === 'function') {
    const netlifyValue = Netlify.env.get(key);
    if (typeof netlifyValue === 'string' && netlifyValue.trim().length > 0) {
      return netlifyValue;
    }
  }
  const nodeValue = process.env[key];
  if (typeof nodeValue === 'string' && nodeValue.trim().length > 0) {
    return nodeValue;
  }
  return undefined;
}

function mapZodIssue(
  pathKey: PropertyKey | undefined,
  messageCode: string,
): { field?: 'email' | 'subject' | 'message'; code: ContactErrorCode } {
  const validCodes: ContactErrorCode[] = [
    'email_required',
    'email_invalid',
    'email_too_long',
    'subject_too_short',
    'subject_too_long',
    'subject_invalid',
    'message_too_short',
    'message_too_long',
  ];

  const code = validCodes.includes(messageCode as ContactErrorCode)
    ? (messageCode as ContactErrorCode)
    : 'invalid_json';

  if (pathKey === 'email' || pathKey === 'subject' || pathKey === 'message') {
    return { field: pathKey, code };
  }
  return { code };
}

export async function handleContactRequest(
  req: Request,
  deps: ContactHandlerDeps = {},
): Promise<Response> {
  const getEnv = deps.getEnv ?? defaultGetEnv;
  const nowMs = deps.nowMs ?? (() => Date.now());
  const requestOrigin = req.headers.get('origin');
  const headers = buildResponseHeaders(
    requestOrigin,
    deps.siteUrl,
    getEnv('ALLOWED_ORIGINS'),
  );

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== 'POST') {
    return Response.json(
      { ok: false, code: 'method_not_allowed' } satisfies ContactApiResponse,
      { status: 405, headers },
    );
  }

  const clientIp =
    deps.clientIp ??
    req.headers.get('x-nf-client-connection-ip') ??
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';

  const currentMs = nowMs();
  const rate = checkRateLimit(clientIp, currentMs);
  if (!rate.allowed) {
    return Response.json(
      {
        ok: false,
        code: 'rate_limited',
        retryAfterSeconds: rate.retryAfterSeconds,
      } satisfies ContactApiResponse,
      {
        status: 429,
        headers: {
          ...headers,
          'Retry-After': String(rate.retryAfterSeconds),
        },
      },
    );
  }

  let rawBody = '';
  try {
    rawBody = await req.text();
  } catch {
    return Response.json(
      { ok: false, code: 'invalid_json' } satisfies ContactApiResponse,
      { status: 400, headers },
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > CONTACT_LIMITS.maxJsonPayloadBytes) {
    return Response.json(
      { ok: false, code: 'payload_too_large' } satisfies ContactApiResponse,
      { status: 413, headers },
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return Response.json(
      { ok: false, code: 'invalid_json' } satisfies ContactApiResponse,
      { status: 400, headers },
    );
  }

  const validation = ContactPayloadSchema.safeParse(parsedJson);
  if (!validation.success) {
    const firstIssue = validation.error.issues[0];
    const mapped = mapZodIssue(firstIssue?.path[0], firstIssue?.message ?? '');
    return Response.json(
      {
        ok: false,
        code: mapped.code,
        ...(mapped.field ? { field: mapped.field } : {}),
      } satisfies ContactApiResponse,
      { status: 400, headers },
    );
  }

  const payload = validation.data;

  // Anti-spam check 1: invisible honeypot filled
  if (payload.companyWebsite.trim().length > 0) {
    return Response.json(
      { ok: false, code: 'spam_detected' } satisfies ContactApiResponse,
      { status: 400, headers },
    );
  }

  // Anti-spam check 2: unrealistic instant submission (< 1.8 seconds)
  const elapsedMs = currentMs - payload.formLoadedAt;
  if (elapsedMs < CONTACT_LIMITS.minHumanFillMs) {
    return Response.json(
      { ok: false, code: 'spam_detected' } satisfies ContactApiResponse,
      { status: 400, headers },
    );
  }

  try {
    const delivery = await deliverContactEmail(
      payload,
      requestOrigin,
      getEnv,
      deps.fetchImpl,
    );

    if (!delivery.ok) {
      const status = delivery.reason === 'mailer_not_configured' ? 503 : 502;
      return Response.json(
        {
          ok: false,
          code: delivery.reason ?? 'delivery_failed',
        } satisfies ContactApiResponse,
        { status, headers },
      );
    }

    return Response.json(
      { ok: true, code: 'sent' } satisfies ContactApiResponse,
      { status: 200, headers },
    );
  } catch {
    return Response.json(
      { ok: false, code: 'delivery_failed' } satisfies ContactApiResponse,
      { status: 502, headers },
    );
  }
}

export default async (req: Request, context: Context): Promise<Response> => {
  return handleContactRequest(req, {
    clientIp: context.ip,
    siteUrl: context.site?.url,
  });
};

export const config: Config = {
  path: '/api/contact',
  method: ['POST', 'OPTIONS'],
};
