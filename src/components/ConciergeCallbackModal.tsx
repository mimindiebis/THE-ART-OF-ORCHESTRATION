import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

export type CallbackChannel = 'phone' | 'whatsapp' | 'email';

interface ConciergeCallbackModalProps {
  isOpen: boolean;
  language: Language;
  prefillNotes?: string;
  prefillVersion?: number;
  onClose: () => void;
}

interface CallbackErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function ConciergeCallbackModal({
  isOpen,
  language,
  prefillNotes = '',
  prefillVersion = 0,
  onClose,
}: ConciergeCallbackModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState<CallbackChannel>('phone');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<CallbackErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const t = TRANSLATIONS[language].contact;

  useEffect(() => {
    if (prefillVersion > 0) {
      setNotes(prefillNotes);
      setSubmitted(false);
      setErrors({});
    }
  }, [prefillNotes, prefillVersion]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const validate = (): CallbackErrors => {
    const nextErrors: CallbackErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = t.errors.fullNameRequired;
    }

    const emailTrimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed) {
      nextErrors.email = t.errors.emailRequired;
    } else if (!emailPattern.test(emailTrimmed)) {
      nextErrors.email = t.errors.emailInvalid;
    }

    const phoneTrimmed = phone.trim();
    if (phoneTrimmed && !/^[+\d\s().-]{6,22}$/.test(phoneTrimmed)) {
      nextErrors.phone = t.errors.phoneInvalid;
    }

    return nextErrors;
  };

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      setErrors(validate());
    }
  }, [language]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
  };

  const channelOptions: { id: CallbackChannel; label: string; icon: typeof Phone }[] = [
    { id: 'phone', label: t.channels.phone, icon: Phone },
    { id: 'whatsapp', label: t.channels.whatsapp, icon: MessageCircle },
    { id: 'email', label: t.channels.email, icon: Mail },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E4DFD5] bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ECE7DF] pb-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6B3F]">
                  THE ART OF ORCHESTRATION · MONACO
                </p>
                <h2
                  id="callback-modal-title"
                  className="font-serif text-2xl font-medium leading-snug text-[#18181B]"
                >
                  {t.modalTitle}
                </h2>
                <p className="text-sm leading-relaxed text-[#57534E]">{t.modalSubtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeModalLabel}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E4DFD5] bg-[#FAF8F4] text-[#57534E] transition-colors hover:border-[#18181B] hover:text-[#18181B] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3.5 rounded-xl border border-[#D4C5AE] bg-[#FAF6EF] p-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6B3F]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-lg font-medium text-[#18181B]">
                      {t.confirmationTitle}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {t.confirmationBodyPrefix} {fullName.trim()}. {t.confirmationBodySuffix}
                    </p>
                  </div>
                </div>

                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#ECE7DF] pb-2">
                    <dt className="text-[#78716C]">{t.summaryChannel}</dt>
                    <dd className="font-medium text-[#8A6B3F]">{t.channels[channel]}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#ECE7DF] pb-2">
                    <dt className="text-[#78716C]">{t.summaryContact}</dt>
                    <dd className="text-right font-medium text-[#18181B]">
                      {email.trim()}
                      {phone.trim() ? ` · ${phone.trim()}` : ''}
                    </dd>
                  </div>
                  {notes.trim() && (
                    <div className="space-y-1.5 pt-1">
                      <dt className="text-xs font-medium text-[#78716C]">{t.summaryNotes}</dt>
                      <dd className="whitespace-pre-line rounded-lg border border-[#E6E1D8] bg-[#FAF8F4] p-3.5 text-xs leading-relaxed text-[#18181B]">
                        {notes.trim()}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE7DF] pt-5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[42px] rounded-md border border-[#D6D0C4] bg-white px-4 py-2 text-xs font-medium text-[#18181B] transition-colors hover:border-[#18181B] cursor-pointer"
                  >
                    {t.sendAnotherButton}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[42px] rounded-md bg-[#18181B] px-5 py-2 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#8A6B3F] cursor-pointer"
                  >
                    {t.closeButton}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="callback-full-name"
                    className="block text-xs font-medium text-[#18181B]"
                  >
                    {t.fullNameLabel} <span className="text-[#8A6B3F]">*</span>
                  </label>
                  <input
                    id="callback-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder={t.fullNamePlaceholder}
                    aria-invalid={errors.fullName ? 'true' : 'false'}
                    className="min-h-[44px] w-full rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#18181B] placeholder:text-[#78716C] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-xs font-medium text-[#9A3412]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="callback-email"
                      className="block text-xs font-medium text-[#18181B]"
                    >
                      {t.emailLabel} <span className="text-[#8A6B3F]">*</span>
                    </label>
                    <input
                      id="callback-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={t.emailPlaceholder}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      className="min-h-[44px] w-full rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#18181B] placeholder:text-[#78716C] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs font-medium text-[#9A3412]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="callback-phone"
                      className="block text-xs font-medium text-[#18181B]"
                    >
                      {t.phoneLabel}
                    </label>
                    <input
                      id="callback-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={t.phonePlaceholder}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      className="min-h-[44px] w-full rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#18181B] placeholder:text-[#78716C] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs font-medium text-[#9A3412]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#18181B]">
                    {t.channelLabel}
                  </span>
                  <div
                    role="group"
                    aria-label={t.channelLabel}
                    className="grid grid-cols-3 gap-2"
                  >
                    {channelOptions.map((opt) => {
                      const Icon = opt.icon;
                      const active = channel === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setChannel(opt.id)}
                          className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-[#FAF8F4]'
                              : 'border-[#D6D0C4] bg-[#FAF8F4] text-[#57534E] hover:border-[#8A6B3F] hover:text-[#18181B]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="callback-notes"
                    className="block text-xs font-medium text-[#18181B]"
                  >
                    {t.notesLabel}
                  </label>
                  <textarea
                    id="callback-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full resize-y rounded-lg border border-[#D6D0C4] bg-[#FAF8F4] px-3.5 py-2.5 text-sm leading-relaxed text-[#18181B] placeholder:text-[#78716C] focus:border-[#8A6B3F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#ECE7DF] pt-4 sm:flex-row sm:items-center">
                  <p className="text-[11px] leading-snug text-[#78716C]">{t.demoNote}</p>

                  <button
                    type="submit"
                    className="min-h-[44px] shrink-0 rounded-md bg-[#18181B] px-5 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer"
                  >
                    {t.submitButton}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
