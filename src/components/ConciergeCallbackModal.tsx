import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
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

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const t = TRANSLATIONS[language].contact;
  const isPhoneRequired = channel === 'phone' || channel === 'whatsapp';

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

  const validate = (targetChannel: CallbackChannel = channel): CallbackErrors => {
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
    if (!phoneTrimmed) {
      if (targetChannel === 'phone') {
        nextErrors.phone = t.errors.phoneRequiredForPhone;
      } else if (targetChannel === 'whatsapp') {
        nextErrors.phone = t.errors.phoneRequiredForWhatsapp;
      }
    } else if (!/^[+\d\s().-]{6,22}$/.test(phoneTrimmed)) {
      nextErrors.phone = t.errors.phoneInvalid;
    }

    return nextErrors;
  };

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      setErrors(validate(channel));
    }
  }, [language]);

  const handleSelectChannel = (nextChannel: CallbackChannel) => {
    setChannel(nextChannel);

    if (nextChannel === 'email' && !phone.trim() && errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
      return;
    }

    if (Object.keys(errors).length > 0) {
      setErrors(validate(nextChannel));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(channel);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);

      if (validationErrors.fullName) {
        fullNameRef.current?.focus();
      } else if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.phone) {
        phoneRef.current?.focus();
      }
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
            className="fixed inset-0 bg-[#18181B]/50 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#DFD9CE] bg-white shadow-2xl"
          >
            {/* Editorial Header Band */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E6E1D8] bg-[#FAF8F4] px-6 py-6 sm:px-8">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8A6B3F]">
                  THE ART OF ORCHESTRATION · MONACO
                </p>
                <h2
                  id="callback-modal-title"
                  className="font-serif text-2xl font-medium leading-snug text-[#18181B] sm:text-[1.75rem]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.modalTitle}
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-[#57534E]">{t.modalSubtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeModalLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFD9CE] bg-white text-[#57534E] transition-colors hover:border-[#18181B] hover:text-[#18181B] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-7">
              {submitted ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4 rounded-xl border border-[#DFD2BC] bg-[#FAF6EF] p-5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#8A6B3F]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h3 className="font-serif text-xl font-medium text-[#18181B]">
                        {t.confirmationTitle}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#57534E]">
                        {t.confirmationBodyPrefix} {fullName.trim()}. {t.confirmationBodySuffix}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#ECE7DF] border-y border-[#ECE7DF] text-sm">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[#78716C]">{t.summaryChannel}</dt>
                      <dd className="font-semibold text-[#8A6B3F]">{t.channels[channel]}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[#78716C]">{t.summaryContact}</dt>
                      <dd className="text-right font-medium tabular-nums text-[#18181B]">
                        {email.trim()}
                        {phone.trim() ? ` · ${phone.trim()}` : ''}
                      </dd>
                    </div>
                    {notes.trim() && (
                      <div className="space-y-2 py-3">
                        <dt className="text-xs font-medium text-[#78716C]">{t.summaryNotes}</dt>
                        <dd className="whitespace-pre-line rounded-xl border border-[#E6E1D8] bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#18181B]">
                          {notes.trim()}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="min-h-[44px] rounded-md border border-[#D6D0C4] bg-white px-5 py-2.5 text-xs font-medium text-[#18181B] transition-colors hover:border-[#18181B] cursor-pointer"
                    >
                      {t.sendAnotherButton}
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[44px] rounded-md bg-[#18181B] px-6 py-2.5 text-xs font-medium text-[#FAF8F4] transition-colors hover:bg-[#8A6B3F] cursor-pointer"
                    >
                      {t.closeButton}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Preferred Callback Channel Selector First */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold tracking-[0.06em] uppercase text-[#57534E]">
                      {t.channelLabel}
                    </span>
                    <div
                      role="group"
                      aria-label={t.channelLabel}
                      className="grid grid-cols-3 gap-2.5"
                    >
                      {channelOptions.map((opt) => {
                        const Icon = opt.icon;
                        const active = channel === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSelectChannel(opt.id)}
                            className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                              active
                                ? 'border-[#18181B] bg-[#18181B] text-[#FAF8F4] shadow-xs'
                                : 'border-[#DFD9CE] bg-[#FAF8F4] text-[#57534E] hover:border-[#8A6B3F] hover:bg-white hover:text-[#18181B]'
                            }`}
                          >
                            <Icon
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active ? 'text-[#C8B58B]' : 'text-[#8A6B3F]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="callback-full-name"
                      className="block text-xs font-medium text-[#18181B]"
                    >
                      {t.fullNameLabel} <span className="text-[#8A6B3F]">*</span>
                    </label>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A6B3F]/80"
                        aria-hidden="true"
                      />
                      <input
                        ref={fullNameRef}
                        id="callback-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder={t.fullNamePlaceholder}
                        aria-invalid={errors.fullName ? 'true' : 'false'}
                        className={`min-h-[46px] w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm text-[#18181B] placeholder:text-[#78716C] transition-all focus:outline-none ${
                          errors.fullName
                            ? 'border-[#B91C1C]/60 bg-[#FEF7F5] focus:border-[#9A3412] focus:ring-2 focus:ring-[#9A3412]/15'
                            : 'border-[#D6D0C4] bg-[#FAF8F4] focus:border-[#8A6B3F] focus:bg-white focus:ring-2 focus:ring-[#8A6B3F]/15'
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p
                        role="alert"
                        className="flex items-center gap-1.5 pt-0.5 text-xs font-medium text-[#9A3412]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="callback-email"
                        className="block text-xs font-medium text-[#18181B]"
                      >
                        {t.emailLabel} <span className="text-[#8A6B3F]">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A6B3F]/80"
                          aria-hidden="true"
                        />
                        <input
                          ref={emailRef}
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
                          className={`min-h-[46px] w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-sm text-[#18181B] placeholder:text-[#78716C] transition-all focus:outline-none ${
                            errors.email
                              ? 'border-[#B91C1C]/60 bg-[#FEF7F5] focus:border-[#9A3412] focus:ring-2 focus:ring-[#9A3412]/15'
                              : 'border-[#D6D0C4] bg-[#FAF8F4] focus:border-[#8A6B3F] focus:bg-white focus:ring-2 focus:ring-[#8A6B3F]/15'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p
                          role="alert"
                          className="flex items-start gap-1.5 pt-0.5 text-xs font-medium text-[#9A3412]"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="callback-phone"
                        className="block text-xs font-medium text-[#18181B]"
                      >
                        {isPhoneRequired ? t.phoneLabelRequired : t.phoneLabel}
                        {isPhoneRequired && <span className="text-[#8A6B3F]"> *</span>}
                      </label>
                      <div className="relative">
                        <Phone
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A6B3F]/80"
                          aria-hidden="true"
                        />
                        <input
                          ref={phoneRef}
                          id="callback-phone"
                          type="tel"
                          required={isPhoneRequired}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder={t.phonePlaceholder}
                          aria-invalid={errors.phone ? 'true' : 'false'}
                          className={`min-h-[46px] w-full rounded-xl border py-2.5 pr-3.5 pl-10 text-sm tabular-nums text-[#18181B] placeholder:text-[#78716C] transition-all focus:outline-none ${
                            errors.phone
                              ? 'border-[#B91C1C]/60 bg-[#FEF7F5] focus:border-[#9A3412] focus:ring-2 focus:ring-[#9A3412]/15'
                              : 'border-[#D6D0C4] bg-[#FAF8F4] focus:border-[#8A6B3F] focus:bg-white focus:ring-2 focus:ring-[#8A6B3F]/15'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p
                          role="alert"
                          className="flex items-start gap-1.5 pt-0.5 text-xs font-medium text-[#9A3412]"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Notes / Composed Experience Brief */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="callback-notes"
                      className="block text-xs font-medium text-[#18181B]"
                    >
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="callback-notes"
                      rows={notes.includes('\n') ? 4 : 3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPlaceholder}
                      className="w-full resize-y rounded-xl border border-[#D6D0C4] bg-[#FAF8F4] px-4 py-3 text-sm leading-relaxed text-[#18181B] placeholder:text-[#78716C] transition-all focus:border-[#8A6B3F] focus:bg-white focus:ring-2 focus:ring-[#8A6B3F]/15 focus:outline-none"
                    />
                  </div>

                  {/* Action Footer */}
                  <div className="flex flex-col items-start justify-between gap-3 border-t border-[#ECE7DF] pt-5 sm:flex-row sm:items-center">
                    <p className="max-w-[260px] text-[11px] leading-snug text-[#78716C]">
                      {t.demoNote}
                    </p>

                    <button
                      type="submit"
                      className="group inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#18181B] px-6 py-2.5 text-xs font-semibold text-[#FAF8F4] transition-colors duration-200 hover:bg-[#8A6B3F] whitespace-nowrap cursor-pointer sm:w-auto"
                    >
                      <span>{t.submitButton}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
