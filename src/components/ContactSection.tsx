import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_COPY,
  GYM_INFO,
  JOIN_SLIP_COPY,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import type { ShiftPreference } from '../utils/demoLeads';
import type { GymStatus } from '../utils/gymHours';

interface ContactSectionProps {
  status: GymStatus;
}

const INDIAN_MOBILE_RE = /^[6-9]\d{9}$/;

function sanitizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function ContactSection({ status }: ContactSectionProps) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shift, setShift] = useState<ShiftPreference>('morning');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanPhone = sanitizeIndianPhone(phone);

    const nextErrors: { name?: string; phone?: string } = {};
    if (trimmedName.length < 2 || trimmedName.length > 60) {
      nextErrors.name = t(CONTACT_COPY.form.nameError);
    }
    if (!INDIAN_MOBILE_RE.test(cleanPhone)) {
      nextErrors.phone = t(CONTACT_COPY.form.phoneError);
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const shiftText = t(JOIN_SLIP_COPY.shifts[shift]);
    const trimmedMsg = message.trim();

    const waBody =
      lang === 'kn'
        ? [
            `ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ!`,
            `ಹೆಸರು: ${trimmedName}`,
            `ಮೊಬೈಲ್: +91 ${cleanPhone}`,
            `ಶಿಫ್ಟ್: ${shiftText}`,
            trimmedMsg ? `ಸಂದೇಶ: ${trimmedMsg}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            `Hello R FITNESS Harihar!`,
            `Name: ${trimmedName}`,
            `Phone: +91 ${cleanPhone}`,
            `Preferred Shift: ${shiftText}`,
            trimmedMsg ? `Message: ${trimmedMsg}` : '',
          ]
            .filter(Boolean)
            .join('\n');

    window.open(buildWhatsAppUrl(waBody), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[#262629] bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
            {t(CONTACT_COPY.eyebrow)}
          </p>
          <h2
            id="contact-heading"
            className={`heading-display mt-1.5 ${
              lang === 'kn'
                ? 'text-[30px] sm:text-[36px]'
                : 'text-[40px] sm:text-[48px] lg:text-[54px]'
            }`}
          >
            <span className="text-white">{t(CONTACT_COPY.headlineTop)} </span>
            <span className="text-[#F5C518]">
              {t(CONTACT_COPY.headlineAccent)}
            </span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
            {t(CONTACT_COPY.subtitle)}
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Details + Quick Message Form */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Details Card */}
            <div className="space-y-4 border border-[#262629] bg-[#141416] p-5 sm:p-6">
              {/* Live IST Pill */}
              <div className="inline-flex items-center gap-2 border border-[#262629] bg-[#0D0D0F] px-3 py-1.5 text-[12px] font-semibold">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? 'bg-[#F5C518]' : 'bg-[#71717A]'
                  }`}
                />
                <span className={status.isOpen ? 'text-[#F5C518]' : 'text-[#D4D4D8]'}>
                  {lang === 'en' ? status.statusEn : status.statusKn}
                </span>
                <span className="text-[#52525B]" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-[#E4E4E7]">
                  {lang === 'en' ? status.detailEn : status.detailKn}
                </span>
              </div>

              <div className="space-y-3.5 text-[13.5px]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#A1A1AA]">
                      {t(CONTACT_COPY.addressLabel)}
                    </p>
                    <p className="mt-0.5 text-white">{t(GYM_INFO.address)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#A1A1AA]">
                      {t(CONTACT_COPY.timingsLabel)}
                    </p>
                    <p className="mt-0.5 text-white">{t(GYM_INFO.timings)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#A1A1AA]">
                      {t(CONTACT_COPY.phoneLabel)}
                    </p>
                    <a
                      href={GYM_INFO.phoneHref}
                      className="mt-0.5 inline-block font-semibold text-white hover:text-[#F5C518]"
                    >
                      {GYM_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F5C518] px-4 py-2.5 text-[12px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
                >
                  <span>{t(CONTACT_COPY.directionsCta)}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'kn'
                      ? 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ನನಗೆ ಜಿಮ್ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.'
                      : 'Hello R FITNESS Harihar! I would like to enquire about joining.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-transparent px-4 py-2.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#F5C518]" />
                  <span>{t(CONTACT_COPY.whatsappDirectCta)}</span>
                </a>
              </div>
            </div>

            {/* Quick WhatsApp Message Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-3.5 border border-[#262629] bg-[#141416] p-5 sm:p-6"
            >
              <h3 className="text-[15px] font-bold text-white">
                {t(CONTACT_COPY.form.title)}
              </h3>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-[11.5px] font-semibold text-[#D4D4D8]"
                  >
                    {t(CONTACT_COPY.form.nameLabel)} *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    maxLength={60}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder={t(CONTACT_COPY.form.namePlaceholder)}
                    className={`h-10 w-full border bg-[#0D0D0F] px-3 text-[13.5px] text-white placeholder-[#71717A] focus:outline-none ${
                      errors.name
                        ? 'border-red-400'
                        : 'border-[#262629] focus:border-[#F5C518]'
                    }`}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-[11.5px] text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1 block text-[11.5px] font-semibold text-[#D4D4D8]"
                  >
                    {t(CONTACT_COPY.form.phoneLabel)} *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder={t(CONTACT_COPY.form.phonePlaceholder)}
                    className={`h-10 w-full border bg-[#0D0D0F] px-3 text-[13.5px] text-white placeholder-[#71717A] focus:outline-none ${
                      errors.phone
                        ? 'border-red-400'
                        : 'border-[#262629] focus:border-[#F5C518]'
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-[11.5px] text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-shift"
                  className="mb-1 block text-[11.5px] font-semibold text-[#D4D4D8]"
                >
                  {t(CONTACT_COPY.form.shiftLabel)}
                </label>
                <select
                  id="contact-shift"
                  value={shift}
                  onChange={(e) => setShift(e.target.value as ShiftPreference)}
                  className="h-10 w-full border border-[#262629] bg-[#0D0D0F] px-3 text-[13px] text-white focus:border-[#F5C518] focus:outline-none"
                >
                  <option value="morning">{t(JOIN_SLIP_COPY.shifts.morning)}</option>
                  <option value="evening">{t(JOIN_SLIP_COPY.shifts.evening)}</option>
                  <option value="flexible">{t(JOIN_SLIP_COPY.shifts.flexible)}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-[11.5px] font-semibold text-[#D4D4D8]"
                >
                  {t(CONTACT_COPY.form.messageLabel)}
                </label>
                <textarea
                  id="contact-message"
                  rows={2}
                  maxLength={300}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(CONTACT_COPY.form.messagePlaceholder)}
                  className="w-full resize-none border border-[#262629] bg-[#0D0D0F] px-3 py-2 text-[13px] text-white placeholder-[#71717A] focus:border-[#F5C518] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#F5C518] px-5 py-2.5 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] cursor-pointer"
              >
                <span>{t(CONTACT_COPY.form.submitCta)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </form>
          </div>

          {/* Right Column: Lazy-Loaded Google Maps Embed + Fallback Bar */}
          <div className="flex flex-col overflow-hidden border border-[#262629] bg-[#141416] lg:col-span-7">
            <div className="relative min-h-[320px] flex-1 bg-[#08080A] lg:min-h-[460px]">
              <iframe
                src={CONTACT_COPY.mapEmbedUrl}
                title="R FITNESS Harihar location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[320px] w-full border-0 grayscale-[0.25] contrast-[1.06] invert-[0.9] hue-rotate-180 lg:min-h-[460px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262629] bg-[#141416] px-4 py-3 text-[12.5px]">
              <span className="inline-flex items-center gap-2 text-[#D4D4D8]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5C518]" />
                <span>{t(GYM_INFO.address)}</span>
              </span>

              <a
                href={GYM_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#F5C518] hover:underline"
              >
                <span>{t(CONTACT_COPY.openMapsFallback)}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
