import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_META } from '../data/portfolio';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '05ec58f8-6413-49ec-ba52-838aa1825403';
const WEB3FORMS_SUBJECT = 'New Portfolio Inquiry from Sivasankaran Portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

interface ToastState {
  message: string;
  tone: 'success' | 'error';
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string, tone: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  const handleCopy = async (value: string, key: 'email' | 'phone', label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copied to clipboard (${value})`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      showToast(`Copy manually: ${value}`);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const senderName = form.name.trim();
    const senderEmail = form.email.trim();
    const optionalSubject = form.subject.trim();
    const bodyMessage = optionalSubject
      ? `Topic: ${optionalSubject}\n\n${form.message.trim()}`
      : form.message.trim();

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: WEB3FORMS_SUBJECT,
          from_name: senderName,
          name: senderName,
          email: senderEmail,
          message: bodyMessage,
          botcheck,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && data.success) {
        setForm(INITIAL_FORM);
        setBotcheck(false);
        showToast(
          `Message delivered — thanks ${senderName}, I'll get back to you soon.`,
          'success'
        );
      } else {
        showToast(
          data.message ||
            `Could not send your message right now. Please email ${SITE_META.email} directly.`,
          'error'
        );
      }
    } catch {
      showToast(
        `Network error while sending. Please try again or email ${SITE_META.email} directly.`,
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F7F7F7] py-20 pb-28 sm:py-24 sm:pb-32 lg:py-28 lg:pb-36">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Hairline Header */}
        <div className="section-divider mb-14">
          <h2 className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.24em] text-[#B45A27] uppercase">
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
            <span>Get in Touch</span>
            <span className="h-[1.5px] w-5 bg-[#B45A27]/70" aria-hidden="true" />
          </h2>
        </div>

        {/* Unified Two-Column Editorial Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Direct Details with One-Click Copy */}
            <div className="flex flex-col justify-between border-b border-[#E5E7EB] bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
              <div>
                <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#111111]">
                  Get in touch.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                  Feel free to reach out regarding embedded systems, instrumentation, RF, or
                  robotics projects and internships.
                </p>

                <div className="mt-8 space-y-3">
                  {/* Email + Copy */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 transition-colors hover:border-[#D1D5DB]">
                    <a
                      href={`mailto:${SITE_META.email}`}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F7F7] text-[#B45A27]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-medium tracking-wider text-[#0F766E] uppercase">
                          Email
                        </p>
                        <p className="truncate text-sm font-semibold text-[#111111]">
                          {SITE_META.email}
                        </p>
                      </div>
                    </a>
                    <motion.button
                      type="button"
                      onClick={() => handleCopy(SITE_META.email, 'email', 'Email')}
                      aria-label="Copy email address"
                      title="Copy email"
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors active:scale-95 ${
                        copiedKey === 'email'
                          ? 'border-[#0F766E]/40 bg-[#0F766E]/5 text-[#0F766E]'
                          : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111111] hover:bg-white hover:text-[#111111]'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedKey === 'email' ? (
                          <motion.span
                            key="email-check"
                            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                            className="inline-flex"
                          >
                            <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="email-copy"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            transition={{ duration: 0.12 }}
                            className="inline-flex"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>

                  {/* Phone + Copy */}
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 transition-colors hover:border-[#D1D5DB]">
                    <a
                      href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`}
                      className="flex min-w-0 flex-1 items-center gap-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F7F7] text-[#0F766E]">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] font-medium tracking-wider text-[#0F766E] uppercase">
                          Phone
                        </p>
                        <p className="truncate text-sm font-semibold text-[#111111]">
                          {SITE_META.phone}
                        </p>
                      </div>
                    </a>
                    <motion.button
                      type="button"
                      onClick={() => handleCopy(SITE_META.phone, 'phone', 'Phone number')}
                      aria-label="Copy phone number"
                      title="Copy phone number"
                      whileTap={{ scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors active:scale-95 ${
                        copiedKey === 'phone'
                          ? 'border-[#0F766E]/40 bg-[#0F766E]/5 text-[#0F766E]'
                          : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563] hover:border-[#111111] hover:bg-white hover:text-[#111111]'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedKey === 'phone' ? (
                          <motion.span
                            key="phone-check"
                            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ type: 'spring', stiffness: 520, damping: 26 }}
                            className="inline-flex"
                          >
                            <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="phone-copy"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.7 }}
                            transition={{ duration: 0.12 }}
                            className="inline-flex"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F7F7] text-[#4B5563]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-medium tracking-wider text-[#0F766E] uppercase">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-[#111111]">{SITE_META.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* LinkedIn Link */}
              <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between text-xs font-semibold text-[#111111] transition-colors hover:text-[#0F766E]"
                >
                  <span className="font-mono">linkedin.com/in/sivasankaran-g-</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F766E]" />
                </a>
              </div>
            </div>

            {/* Right Column: Minimalist Validated Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 lg:col-span-7 lg:p-10"
            >
              {/* Hidden Web3Forms Spam Honeypot */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                style={{ display: 'none' }}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] font-medium tracking-wider text-[#334155] uppercase"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111111] transition-all placeholder:text-[#9CA3AF] focus:bg-white focus:ring-2 focus:outline-none ${
                      errors.name
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-500/15'
                        : 'border-[#E5E7EB] focus:border-[#111111] focus:ring-[#111111]/10'
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] font-medium tracking-wider text-[#334155] uppercase"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111111] transition-all placeholder:text-[#9CA3AF] focus:bg-white focus:ring-2 focus:outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-500/15'
                        : 'border-[#E5E7EB] focus:border-[#111111] focus:ring-[#111111]/10'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] font-medium tracking-wider text-[#334155] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Internship inquiry, project collaboration, etc."
                  className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111111] transition-all placeholder:text-[#9CA3AF] focus:border-[#111111] focus:bg-white focus:ring-2 focus:ring-[#111111]/10 focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] font-medium tracking-wider text-[#334155] uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the opportunity or engineering challenge..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full resize-none rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#111111] transition-all placeholder:text-[#9CA3AF] focus:bg-white focus:ring-2 focus:outline-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-500/15'
                      : 'border-[#E5E7EB] focus:border-[#111111] focus:ring-[#111111]/10'
                  }`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#64748B]">
                  Prefer email?{' '}
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#0F766E]"
                  >
                    Open mail client
                  </a>
                </p>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={isSubmitting ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#111111] px-6 py-2.5 font-mono text-xs font-medium tracking-[0.12em] text-white uppercase shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F766E] active:scale-95 disabled:pointer-events-none disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className={`fixed right-5 bottom-5 z-50 flex max-w-md items-start gap-3 rounded-xl border px-4 py-3.5 text-sm text-white shadow-2xl ${
              toast.tone === 'error'
                ? 'border-red-900/70 bg-[#1B1111]'
                : 'border-neutral-800 bg-[#111111]'
            }`}
          >
            {toast.tone === 'error' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
            )}
            <p className="leading-snug text-neutral-100">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
