import { z } from 'zod';

export const CONTACT_LIMITS = {
  emailMin: 5,
  emailMax: 160,
  subjectMin: 4,
  subjectMax: 120,
  messageMin: 15,
  messageMax: 2000,
  minHumanFillMs: 1800,
  maxJsonPayloadBytes: 16 * 1024,
} as const;

const NO_CRLF_PATTERN = /^[^\r\n]*$/;

export const ContactPayloadSchema = z.object({
  email: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.emailMin, { message: 'email_required' })
    .max(CONTACT_LIMITS.emailMax, { message: 'email_too_long' })
    .regex(NO_CRLF_PATTERN, { message: 'email_invalid' })
    .email({ message: 'email_invalid' })
    .transform((value) => value.toLowerCase()),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, { message: 'subject_too_short' })
    .max(CONTACT_LIMITS.subjectMax, { message: 'subject_too_long' })
    .regex(NO_CRLF_PATTERN, { message: 'subject_invalid' }),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, { message: 'message_too_short' })
    .max(CONTACT_LIMITS.messageMax, { message: 'message_too_long' }),
  // Invisible anti-spam trap: bots auto-fill hidden fields; humans leave it empty.
  companyWebsite: z.string().max(200).optional().default(''),
  // Timestamp when the visitor mounted the form (milliseconds epoch).
  formLoadedAt: z.number().int().positive(),
});

export type ContactPayload = z.infer<typeof ContactPayloadSchema>;

export type ContactErrorCode =
  | 'email_required'
  | 'email_invalid'
  | 'email_too_long'
  | 'subject_too_short'
  | 'subject_too_long'
  | 'subject_invalid'
  | 'message_too_short'
  | 'message_too_long'
  | 'spam_detected'
  | 'rate_limited'
  | 'payload_too_large'
  | 'method_not_allowed'
  | 'mailer_not_configured'
  | 'delivery_failed'
  | 'invalid_json';

export interface ContactApiResponse {
  ok: boolean;
  code: 'sent' | ContactErrorCode;
  field?: 'email' | 'subject' | 'message';
  retryAfterSeconds?: number;
}
