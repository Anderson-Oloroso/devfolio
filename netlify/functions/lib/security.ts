const BUILTIN_ALLOWED_ORIGINS = new Set<string>([
  'https://devfolio.lotusneo.dev',
  'https://anderson-oloroso.github.io',
  'http://localhost:5173',
  'http://localhost:8888',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:8888',
]);

export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 5;

const requestBuckets = new Map<string, number[]>();

export function parseOrigin(raw: string | undefined | null): string | null {
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

export function isAllowedOrigin(
  requestOrigin: string | null,
  siteUrl?: string,
  extraOriginsCsv?: string,
): string | null {
  if (!requestOrigin) return null;

  const allowed = new Set<string>(BUILTIN_ALLOWED_ORIGINS);
  const siteOrigin = parseOrigin(siteUrl);
  if (siteOrigin) {
    allowed.add(siteOrigin);
  }

  if (extraOriginsCsv) {
    for (const entry of extraOriginsCsv.split(',')) {
      const normalized = parseOrigin(entry.trim());
      if (normalized) {
        allowed.add(normalized);
      }
    }
  }

  return allowed.has(requestOrigin) ? requestOrigin : null;
}

export function buildResponseHeaders(
  requestOrigin: string | null,
  siteUrl?: string,
  extraOriginsCsv?: string,
): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    Vary: 'Origin',
  };

  const allowedOrigin = isAllowedOrigin(requestOrigin, siteUrl, extraOriginsCsv);
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    headers['Access-Control-Max-Age'] = '86400';
  }

  return headers;
}

export function checkRateLimit(
  clientIp: string,
  nowMs = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  const key = clientIp.trim() || 'unknown';
  const windowStart = nowMs - RATE_LIMIT_WINDOW_MS;
  const recent = (requestBuckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000),
    );
    requestBuckets.set(key, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(nowMs);
  requestBuckets.set(key, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimiterForTests(): void {
  requestBuckets.clear();
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
