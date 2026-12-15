import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PROFILE_DATA } from '../../data/profile';
import {
  CONTACT_LIMITS,
  ContactPayloadSchema,
  type ContactApiResponse,
  type ContactErrorCode,
} from '../../shared/contactSchema';
import { KineticSection } from '../ui/KineticSection';

type FormField = 'email' | 'subject' | 'message';
type FieldErrors = Partial<Record<FormField, string>>;
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

function resolveContactEndpoint(): string {
  const configured = import.meta.env.VITE_CONTACT_API_URL;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim();
  }
  return '/api/contact';
}

export function ContactSection() {
  const { pick, t } = useLanguage();

  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [serverErrorMessage, setServerErrorMessage] = useState<string>('');
  const [sentToSenderPreview, setSentToSenderPreview] = useState<string>('');

  const resolveErrorText = (code: string | undefined): string => {
    const map = t.contact.errors as Record<string, string>;
    if (code && code in map) {
      return map[code];
    }
    return t.contact.errors.delivery_failed;
  };

  const validateSingleField = (field: FormField, value: string): string | undefined => {
    const partialSchema = ContactPayloadSchema.pick({ [field]: true } as Record<
      FormField,
      true
    >);
    const result = partialSchema.safeParse({ [field]: value });
    if (result.success) return undefined;
    const code = result.error.issues[0]?.message;
    return resolveErrorText(code);
  };

  const handleFieldBlur = (field: FormField, value: string) => {
    const err = validateSingleField(field, value);
    setFieldErrors((prev) => ({ ...prev, [field]: err }));
  };

  const resetFormForNextMessage = () => {
    setEmail('');
    setSubject('');
    setMessage('');
    setCompanyWebsite('');
    setFieldErrors({});
    setServerErrorMessage('');
    setSubmitStatus('idle');
    setFormLoadedAt(Date.now());
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerErrorMessage('');

    const parsed = ContactPayloadSchema.safeParse({
      email,
      subject,
      message,
      companyWebsite,
      formLoadedAt,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === 'email' || key === 'subject' || key === 'message') &&
          !nextErrors[key]
        ) {
          nextErrors[key] = resolveErrorText(issue.message);
        }
      }
      setFieldErrors(nextErrors);
      setSubmitStatus('error');
      setServerErrorMessage(
        Object.values(nextErrors)[0] ?? t.contact.errors.invalid_json,
      );
      return;
    }

    if (parsed.data.companyWebsite.trim().length > 0) {
      setSubmitStatus('error');
      setServerErrorMessage(t.contact.errors.spam_detected);
      return;
    }

    setFieldErrors({});
    setSubmitStatus('submitting');

    try {
      const response = await fetch(resolveContactEndpoint(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(parsed.data),
      });

      let payload: ContactApiResponse | null = null;
      try {
        payload = (await response.json()) as ContactApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        const errCode = payload?.code as ContactErrorCode | undefined;
        const localized = resolveErrorText(errCode);
        if (payload?.field) {
          setFieldErrors({ [payload.field]: localized });
        }
        setSubmitStatus('error');
        setServerErrorMessage(localized);
        return;
      }

      setSentToSenderPreview(parsed.data.email);
      setEmail('');
      setSubject('');
      setMessage('');
      setCompanyWebsite('');
      setFieldErrors({});
      setSubmitStatus('success');
      setFormLoadedAt(Date.now());
    } catch {
      setSubmitStatus('error');
      setServerErrorMessage(t.contact.errors.network_error);
    }
  };

  return (
    <KineticSection id="contact">
      <div>
        <div className="surface-card overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 6 Columns: Narrative & Direct Validated Contact Form */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
                {t.contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
                {t.contact.intro}
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label={t.contact.formTitle}
                data-testid="direct-contact-form"
                className="mt-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
                  <div className="flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold text-[var(--fg-primary)]">
                      {t.contact.formTitle}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                    {t.contact.requiredHint}
                  </span>
                </div>

                {/* Invisible Anti-Spam Honeypot Field */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-company-website">
                    {t.contact.honeypotLabel}
                  </label>
                  <input
                    id="contact-company-website"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {submitStatus === 'success' ? (
                  <div
                    role="status"
                    data-testid="contact-form-success"
                    className="rounded-xl border border-[var(--accent-primary)]/45 bg-[var(--accent-primary-soft)] p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-base font-bold text-[var(--fg-primary)]">
                          {t.contact.successTitle}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                          {t.contact.successBody}
                        </p>
                        {sentToSenderPreview && (
                          <p className="font-mono mt-2 text-xs text-[var(--accent-primary)]">
                            Reply-To: {sentToSenderPreview}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={resetFormForNextMessage}
                          className="mt-4 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--fg-primary)] transition-colors hover:border-[var(--accent-primary)]"
                        >
                          {t.contact.sendAnotherButton}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Field 1: Email (Required) */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-[var(--fg-primary)]"
                      >
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={CONTACT_LIMITS.emailMax}
                        placeholder={t.contact.emailPlaceholder}
                        value={email}
                        onChange={(e) => {
                          const val = e.target.value;
                          setEmail(val);
                          if (fieldErrors.email) {
                            handleFieldBlur('email', val);
                          }
                        }}
                        onBlur={(e) => handleFieldBlur('email', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? 'contact-email-error' : undefined
                        }
                        className={`w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none ${
                          fieldErrors.email
                            ? 'border-rose-500/75 focus:border-rose-400'
                            : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    {/* Field 2: Subject (Required) */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[var(--fg-primary)]"
                        >
                          {t.contact.subjectLabel}
                        </label>
                        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                          {subject.length}/{CONTACT_LIMITS.subjectMax}
                        </span>
                      </div>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        maxLength={CONTACT_LIMITS.subjectMax}
                        placeholder={t.contact.subjectPlaceholder}
                        value={subject}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSubject(val);
                          if (fieldErrors.subject) {
                            handleFieldBlur('subject', val);
                          }
                        }}
                        onBlur={(e) => handleFieldBlur('subject', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.subject)}
                        aria-describedby={
                          fieldErrors.subject ? 'contact-subject-error' : undefined
                        }
                        className={`w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none ${
                          fieldErrors.subject
                            ? 'border-rose-500/75 focus:border-rose-400'
                            : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
                        }`}
                      />
                      {fieldErrors.subject && (
                        <p
                          id="contact-subject-error"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {fieldErrors.subject}
                        </p>
                      )}
                    </div>

                    {/* Field 3: Message (Required) */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[var(--fg-primary)]"
                        >
                          {t.contact.messageLabel}
                        </label>
                        <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                          {message.length}/{CONTACT_LIMITS.messageMax}
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        maxLength={CONTACT_LIMITS.messageMax}
                        placeholder={t.contact.messagePlaceholder}
                        value={message}
                        onChange={(e) => {
                          const val = e.target.value;
                          setMessage(val);
                          if (fieldErrors.message) {
                            handleFieldBlur('message', val);
                          }
                        }}
                        onBlur={(e) => handleFieldBlur('message', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={
                          fieldErrors.message ? 'contact-message-error' : undefined
                        }
                        className={`w-full resize-y rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none ${
                          fieldErrors.message
                            ? 'border-rose-500/75 focus:border-rose-400'
                            : 'border-[var(--border-hairline)] focus:border-[var(--accent-primary)]'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 text-xs font-medium text-rose-400"
                        >
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Dedicated Error / Confirmation Feedback Space */}
                    {submitStatus === 'error' && serverErrorMessage && (
                      <div
                        role="alert"
                        data-testid="contact-form-error"
                        className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-300"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-semibold text-rose-200">
                            {t.contact.errorBannerTitle}
                          </p>
                          <p className="mt-0.5 leading-relaxed">{serverErrorMessage}</p>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitStatus === 'submitting'}
                      data-testid="contact-submit-button"
                      className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[var(--accent-primary-strong)] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitStatus === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>{t.contact.submittingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>{t.contact.submitButton}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Right 6 Columns: Philosophy + Verified Channels Grid */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <p className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {pick(PROFILE_DATA.philosophy)}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={PROFILE_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--fg-muted)]">
                      {t.contact.githubCardLabel}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                      GitHub
                    </p>
                    <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                      @{PROFILE_DATA.handle}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-secondary)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--fg-muted)]">
                      {t.contact.linkedinCardLabel}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--accent-secondary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                      LinkedIn
                    </p>
                    <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                      /in/Anderson-oloroso
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_DATA.studioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--fg-muted)]">
                      {t.contact.lotusNeoCardLabel}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                      {PROFILE_DATA.studioBrand}
                    </p>
                    <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                      lotusneo.dev
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE_DATA.contact.cvUrl}
                  download
                  className="flex flex-col justify-between rounded-2xl border border-[var(--accent-primary)]/45 bg-[var(--accent-primary-soft)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--accent-primary)]">
                      {t.contact.cvCardLabel}
                    </span>
                    <Download
                      className="h-4 w-4 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="font-display text-lg font-bold text-[var(--fg-primary)]">
                      {t.contact.cvCardAction}
                    </p>
                    <p className="font-mono mt-0.5 text-xs text-[var(--fg-secondary)]">
                      PDF · ES / EN C1
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-4 sm:col-span-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-xs font-medium text-[var(--fg-muted)]">
                      {t.contact.locationLabel}
                    </span>
                    <p className="text-sm font-semibold text-[var(--fg-primary)]">
                      {pick(PROFILE_DATA.locationDetail)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </KineticSection>
  );
}
