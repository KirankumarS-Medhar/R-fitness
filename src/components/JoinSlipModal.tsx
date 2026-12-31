import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  GYM_INFO,
  JOIN_SLIP_COPY,
  MEMBERSHIP_PLANS,
  type PlanId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import {
  formatLeadTimestampIST,
  generateLeadRefId,
  saveDemoLead,
  type DemoLead,
  type ShiftPreference,
} from '../utils/demoLeads';

interface JoinSlipModalProps {
  open: boolean;
  initialPlanId: PlanId;
  onClose: () => void;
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

export function JoinSlipModal({
  open,
  initialPlanId,
  onClose,
}: JoinSlipModalProps) {
  const { lang, t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [step, setStep] = useState<'form' | 'slip'>('form');
  const [planId, setPlanId] = useState<PlanId>(initialPlanId);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [shift, setShift] = useState<ShiftPreference>('morning');
  const [goal, setGoal] = useState('Weight Loss');
  const [ladiesZone, setLadiesZone] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [lead, setLead] = useState<DemoLead | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync selected plan & reset fresh lead when modal opens
  useEffect(() => {
    if (open) {
      setPlanId(initialPlanId);
      setStep('form');
      setLead(null);
      setErrors({});
      setCopied(false);
    }
  }, [open, initialPlanId]);

  // Modal accessibility: scroll lock, Escape dismiss, focus restore
  useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('printing-slip');
      prevActive?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const selectedPlan =
    MEMBERSHIP_PLANS.find((p) => p.id === planId) ?? MEMBERSHIP_PLANS[1];

  const getShiftLabel = (value: ShiftPreference) =>
    t(JOIN_SLIP_COPY.shifts[value]);

  const getGoalLabel = (goalValue: string) => {
    const match = JOIN_SLIP_COPY.goals.find((g) => g.value === goalValue);
    return match ? (lang === 'en' ? match.en : match.kn) : goalValue;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanPhone = sanitizeIndianPhone(phone);

    const nextErrors: { name?: string; phone?: string } = {};
    if (trimmedName.length < 2 || trimmedName.length > 60) {
      nextErrors.name = t(JOIN_SLIP_COPY.errors.nameRequired);
    }
    if (!INDIAN_MOBILE_RE.test(cleanPhone)) {
      nextErrors.phone = t(JOIN_SLIP_COPY.errors.phoneInvalid);
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    // Reuse existing Ref ID when editing details so localStorage never gets duplicates
    const newLead: DemoLead = {
      id: lead ? lead.id : generateLeadRefId(),
      createdAt: lead ? lead.createdAt : new Date().toISOString(),
      name: trimmedName,
      phone: cleanPhone,
      planId: selectedPlan.id,
      planName: selectedPlan.name.en,
      planPrice: selectedPlan.price,
      shift,
      ladiesZone,
      goal,
      language: lang,
      status: lead ? lead.status : 'pending_desk',
    };

    saveDemoLead(newLead);
    setLead(newLead);
    setErrors({});
    setCopied(false);
    setStep('slip');
  };

  const buildSlipPlainText = (activeLead: DemoLead): string => {
    const planLabel = t(
      (
        MEMBERSHIP_PLANS.find((p) => p.id === activeLead.planId) ??
        MEMBERSHIP_PLANS[1]
      ).name,
    );
    const shiftText = getShiftLabel(activeLead.shift);
    const goalText = getGoalLabel(activeLead.goal);
    const ladiesText = activeLead.ladiesZone
      ? t(JOIN_SLIP_COPY.slip.yes)
      : t(JOIN_SLIP_COPY.slip.no);
    const timestamp = formatLeadTimestampIST(activeLead.createdAt);

    if (lang === 'kn') {
      return [
        `ಆರ್ ಫಿಟ್‌ನೆಸ್ (R FITNESS) — ಹರಿಹರ`,
        `ಪೇಪರ್ ದೃಢೀಕರಣ ಚೀಟಿ (ಕೌಂಟರ್ ದೃಢೀಕರಣ ಬಾಕಿ ಇದೆ)`,
        `ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆ: ${activeLead.id}`,
        `ದಿನಾಂಕ: ${timestamp}`,
        `ಹೆಸರು: ${activeLead.name}`,
        `ಮೊಬೈಲ್: +91 ${activeLead.phone}`,
        `ಯೋಜನೆ: ${planLabel} (${activeLead.planPrice}/ತಿಂಗಳು)`,
        `ಶಿಫ್ಟ್: ${shiftText}`,
        `ಗುರಿ: ${goalText}`,
        `ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ವಿಭಾಗ: ${ladiesText}`,
        `ವಿಳಾಸ: ${GYM_INFO.address.kn}`,
      ].join('\n');
    }

    return [
      `R FITNESS — Harihar`,
      `Paper Confirmation Slip (PENDING DESK CONFIRMATION)`,
      `Ref ID: ${activeLead.id}`,
      `Date (IST): ${timestamp}`,
      `Name: ${activeLead.name}`,
      `Phone: +91 ${activeLead.phone}`,
      `Plan: ${planLabel} (${activeLead.planPrice}/month)`,
      `Shift: ${shiftText}`,
      `Goal: ${goalText}`,
      `Ladies Safe Zone: ${ladiesText}`,
      `Address: ${GYM_INFO.address.en}`,
    ].join('\n');
  };

  const handlePrint = () => {
    document.body.classList.add('printing-slip');
    const cleanup = () => {
      document.body.classList.remove('printing-slip');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    window.setTimeout(cleanup, 1200);
  };

  const handleCopy = async () => {
    if (!lead) return;
    const text = buildSlipPlainText(lead);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } catch {
        // Silently ignore clipboard block
      }
      document.body.removeChild(textarea);
    }
  };

  return (
    <div
      id="join-slip-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-slip-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="join-slip-modal-panel"
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#262629] bg-[#0D0D0F] shadow-2xl shadow-black"
      >
        {/* Top Bar (hidden when printing) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#262629] bg-[#0D0D0F] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F5C518]">
            <FileText className="h-4 w-4" />
            <span>
              {step === 'form'
                ? t(JOIN_SLIP_COPY.eyebrowForm)
                : t(JOIN_SLIP_COPY.slip.eyebrow)}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t(JOIN_SLIP_COPY.closeAria)}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#262629] bg-[#141416] text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step A: Quick Slot Form */}
        {step === 'form' && (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5 sm:p-6">
            <div>
              <h2
                id="join-slip-modal-title"
                className="heading-display text-[28px] text-white sm:text-[34px]"
              >
                {t(JOIN_SLIP_COPY.titleForm)}
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                {t(JOIN_SLIP_COPY.subtitleForm)}
              </p>
            </div>

            {/* Plan Dropdown */}
            <div>
              <label
                htmlFor="slip-plan"
                className="mb-1.5 block text-[12px] font-semibold text-[#D4D4D8]"
              >
                {t(JOIN_SLIP_COPY.planLabel)}
              </label>
              <select
                id="slip-plan"
                value={planId}
                onChange={(e) => setPlanId(e.target.value as PlanId)}
                className="h-11 w-full border border-[#262629] bg-[#141416] px-3 text-[14px] text-white focus:border-[#F5C518] focus:outline-none"
              >
                {MEMBERSHIP_PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(p.name)} — {p.price} {t(p.period)}
                  </option>
                ))}
              </select>
            </div>

            {/* Full Name */}
            <div>
              <label
                htmlFor="slip-name"
                className="mb-1.5 block text-[12px] font-semibold text-[#D4D4D8]"
              >
                {t(JOIN_SLIP_COPY.nameLabel)} *
              </label>
              <input
                id="slip-name"
                type="text"
                autoComplete="name"
                maxLength={60}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={t(JOIN_SLIP_COPY.namePlaceholder)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'slip-name-error' : undefined}
                className={`h-11 w-full border bg-[#141416] px-3 text-[14px] text-white placeholder-[#71717A] focus:outline-none ${
                  errors.name
                    ? 'border-red-400 focus:border-red-400'
                    : 'border-[#262629] focus:border-[#F5C518]'
                }`}
              />
              {errors.name && (
                <p
                  id="slip-name-error"
                  role="alert"
                  className="mt-1 text-[12px] text-red-400"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="slip-phone"
                className="mb-1.5 block text-[12px] font-semibold text-[#D4D4D8]"
              >
                {t(JOIN_SLIP_COPY.phoneLabel)} *
              </label>
              <div className="flex">
                <span className="inline-flex h-11 items-center border border-r-0 border-[#262629] bg-[#08080A] px-3 text-[13px] font-semibold text-[#A1A1AA]">
                  +91
                </span>
                <input
                  id="slip-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  placeholder={t(JOIN_SLIP_COPY.phonePlaceholder)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'slip-phone-error' : undefined}
                  className={`h-11 flex-1 border bg-[#141416] px-3 text-[14px] text-white placeholder-[#71717A] focus:outline-none ${
                    errors.phone
                      ? 'border-red-400 focus:border-red-400'
                      : 'border-[#262629] focus:border-[#F5C518]'
                  }`}
                />
              </div>
              {errors.phone && (
                <p
                  id="slip-phone-error"
                  role="alert"
                  className="mt-1 text-[12px] text-red-400"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Shift + Goal */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="slip-shift"
                  className="mb-1.5 block text-[12px] font-semibold text-[#D4D4D8]"
                >
                  {t(JOIN_SLIP_COPY.shiftLabel)}
                </label>
                <select
                  id="slip-shift"
                  value={shift}
                  onChange={(e) => setShift(e.target.value as ShiftPreference)}
                  className="h-11 w-full border border-[#262629] bg-[#141416] px-3 text-[13.5px] text-white focus:border-[#F5C518] focus:outline-none"
                >
                  <option value="morning">
                    {t(JOIN_SLIP_COPY.shifts.morning)}
                  </option>
                  <option value="evening">
                    {t(JOIN_SLIP_COPY.shifts.evening)}
                  </option>
                  <option value="flexible">
                    {t(JOIN_SLIP_COPY.shifts.flexible)}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="slip-goal"
                  className="mb-1.5 block text-[12px] font-semibold text-[#D4D4D8]"
                >
                  {t(JOIN_SLIP_COPY.goalLabel)}
                </label>
                <select
                  id="slip-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="h-11 w-full border border-[#262629] bg-[#141416] px-3 text-[13.5px] text-white focus:border-[#F5C518] focus:outline-none"
                >
                  {JOIN_SLIP_COPY.goals.map((g) => (
                    <option key={g.value} value={g.value}>
                      {lang === 'en' ? g.en : g.kn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Ladies Safe Zone Checkbox */}
            <label
              htmlFor="slip-ladies-zone"
              className="flex cursor-pointer items-center gap-3 border border-[#262629] bg-[#141416] p-3.5 text-[13px] text-[#E4E4E7] transition-colors hover:border-[#F5C518]/60"
            >
              <input
                id="slip-ladies-zone"
                type="checkbox"
                checked={ladiesZone}
                onChange={(e) => setLadiesZone(e.target.checked)}
                className="h-4 w-4 accent-[#F5C518]"
              />
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5C518]" />
              <span>{t(JOIN_SLIP_COPY.ladiesLabel)}</span>
            </label>

            <button
              type="submit"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] cursor-pointer"
            >
              <span>{t(JOIN_SLIP_COPY.generateCta)}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* Step B: Printable Paper Confirmation Slip */}
        {step === 'slip' && lead && (
          <div className="space-y-4 p-5 sm:p-6 print:space-y-0 print:p-0">
            <div
              id="paper-confirmation-slip"
              className="border border-[#F5C518]/70 bg-[#141416] p-5 sm:p-6"
            >
              {/* Receipt Header */}
              <div className="flex flex-col gap-2 border-b border-dashed border-[#3F3F46] pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2
                    id="join-slip-modal-title"
                    className="heading-display text-[28px] text-white sm:text-[32px]"
                  >
                    <span className="text-[#F5C518]">R</span> FITNESS · Harihar
                  </h2>
                  <p className="mt-1 text-[12px] text-[#A1A1AA]">
                    {t(GYM_INFO.address)}
                  </p>
                  <p className="text-[12px] text-[#A1A1AA]">
                    {GYM_INFO.phoneDisplay}
                  </p>
                </div>

                <span className="slip-print-badge inline-flex w-fit items-center border border-[#F5C518] bg-[#F5C518]/12 px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase text-[#F5C518]">
                  {t(JOIN_SLIP_COPY.slip.statusBadge)}
                </span>
              </div>

              {/* Ref & Timestamp */}
              <div className="grid gap-3 border-b border-dashed border-[#3F3F46] py-3.5 sm:grid-cols-2">
                <div>
                  <p className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.refLabel)}
                  </p>
                  <p
                    className="mt-0.5 text-[24px] font-extrabold tabular-nums tracking-wider text-[#F5C518]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {lead.id}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.dateLabel)}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-white">
                    {formatLeadTimestampIST(lead.createdAt)}
                  </p>
                </div>
              </div>

              {/* Details Rows */}
              <dl className="divide-y divide-[#262629] text-[13px]">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.memberLabel)}
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {lead.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.phoneLabel)}
                  </dt>
                  <dd className="text-right font-semibold tabular-nums text-white">
                    +91 {lead.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.planLabel)}
                  </dt>
                  <dd className="text-right font-bold text-[#F5C518]">
                    {t(
                      (
                        MEMBERSHIP_PLANS.find((p) => p.id === lead.planId) ??
                        MEMBERSHIP_PLANS[1]
                      ).name,
                    )}{' '}
                    · {lead.planPrice}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.shiftLabel)}
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {getShiftLabel(lead.shift)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.goalLabel)}
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {getGoalLabel(lead.goal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#A1A1AA]">
                    {t(JOIN_SLIP_COPY.slip.ladiesLabel)}
                  </dt>
                  <dd className="text-right font-medium text-white">
                    {lead.ladiesZone
                      ? t(JOIN_SLIP_COPY.slip.yes)
                      : t(JOIN_SLIP_COPY.slip.no)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 border-t border-dashed border-[#3F3F46] pt-3.5 text-[12px] leading-relaxed text-[#A1A1AA]">
                {t(JOIN_SLIP_COPY.slip.deskHint)}
              </p>
            </div>

            {/* Action Buttons (hidden when printing) */}
            <div className="no-print space-y-2.5">
              <a
                href={buildWhatsAppUrl(buildSlipPlainText(lead))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
              >
                <span>{t(JOIN_SLIP_COPY.slip.whatsappCta)}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/25 bg-[#141416] px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
                >
                  <Printer className="h-4 w-4" />
                  <span>{t(JOIN_SLIP_COPY.slip.printCta)}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#262629] bg-[#141416] px-4 py-2.5 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-[#D4D4D8] transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#F5C518]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>
                    {copied
                      ? t(JOIN_SLIP_COPY.slip.copiedCta)
                      : t(JOIN_SLIP_COPY.slip.copyCta)}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setStep('form')}
                className="w-full py-1.5 text-center text-[12px] font-medium text-[#A1A1AA] hover:text-white cursor-pointer"
              >
                {t(JOIN_SLIP_COPY.slip.editDetails)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
