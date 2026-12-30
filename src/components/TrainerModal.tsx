import { useEffect, useRef } from 'react';
import { ArrowRight, Check, Clock, ShieldCheck, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  GYM_INFO,
  TRAINERS_COPY,
  TRAINERS_DATA,
  type TrainerId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface TrainerModalProps {
  trainerId: TrainerId | null;
  onClose: () => void;
}

export function TrainerModal({ trainerId, onClose }: TrainerModalProps) {
  const { lang, t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!trainerId) return;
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
      prevActive?.focus();
    };
  }, [trainerId, onClose]);

  if (!trainerId) return null;

  const trainer =
    TRAINERS_DATA.find((item) => item.id === trainerId) ?? TRAINERS_DATA[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trainer-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#262629] bg-[#0D0D0F] shadow-2xl shadow-black">
        {/* Top Close Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#262629] bg-[#0D0D0F] px-5 py-3.5 sm:px-7">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F5C518]">
            <ShieldCheck className="h-4 w-4" />
            <span>{t(trainer.badge)}</span>
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t(TRAINERS_COPY.modal.closeAria)}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#262629] bg-[#141416] text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Split */}
        <div className="grid gap-0 md:grid-cols-12">
          {/* Portrait */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#08080A] md:col-span-5 md:aspect-auto md:min-h-[380px]">
            <img
              src={trainer.image}
              alt={`${t(trainer.name)} — ${t(trainer.role)}`}
              className="h-full w-full object-cover"
              style={{ objectPosition: trainer.objectPosition }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0D0D0F]/55"
            />
          </div>

          {/* Details */}
          <div className="space-y-5 p-5 sm:p-7 md:col-span-7">
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.12em] uppercase text-[#F5C518]">
                {t(trainer.role)}
              </p>
              <h2
                id="trainer-modal-title"
                className="heading-display mt-1 text-[30px] text-white sm:text-[36px]"
              >
                {t(trainer.name)}
              </h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#D4D4D8]">
                {t(trainer.bio)}
              </p>
            </div>

            {/* Specialties */}
            <div>
              <h3 className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                {t(TRAINERS_COPY.modal.specialtiesTitle)}
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {trainer.specialties[lang].map((item) => (
                  <span
                    key={item}
                    className="border border-[#262629] bg-[#141416] px-3 py-1 text-[12px] font-medium text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Approach bullets */}
            <div>
              <h3 className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                {t(TRAINERS_COPY.modal.approachTitle)}
              </h3>
              <ul className="mt-2.5 space-y-2">
                {trainer.approachPoints[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[13px] leading-snug text-[#E4E4E7]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual Shifts */}
            <div className="flex items-start gap-2.5 border border-[#262629] bg-[#141416] p-3 text-[12.5px]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
              <div>
                <p className="font-semibold text-white">
                  {t(TRAINERS_COPY.modal.shiftsLabel)}
                </p>
                <p className="mt-0.5 text-[#A1A1AA]">
                  {t(GYM_INFO.timings)}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2.5 border-t border-[#262629] pt-4 sm:flex-row">
              <a
                href={buildWhatsAppUrl(t(trainer.whatsappMsg))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 bg-[#F5C518] px-5 py-3 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
              >
                <span>{t(TRAINERS_COPY.modal.bookTrialCta)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href="#membership"
                onClick={onClose}
                className="inline-flex items-center justify-center border border-[#262629] bg-[#141416] px-5 py-3 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
              >
                {t(TRAINERS_COPY.modal.membershipCta)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
