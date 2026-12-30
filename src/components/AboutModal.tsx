import { useEffect, useRef } from 'react';
import {
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { ABOUT_COPY, GYM_INFO } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
}

const PILLAR_ICONS = {
  mission: Target,
  vision: Compass,
  values: ShieldCheck,
} as const;

export function AboutModal({ open, onClose }: AboutModalProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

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
      prevActive?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#262629] bg-[#0D0D0F] shadow-2xl shadow-black">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#262629] bg-[#0D0D0F] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5C518]">
              {t(ABOUT_COPY.modal.eyebrow)}
            </p>
            <h2
              id="about-modal-title"
              className="heading-display mt-1 text-[26px] text-white sm:text-[32px]"
            >
              {t(ABOUT_COPY.modal.title)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t(ABOUT_COPY.modal.closeAria)}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#262629] bg-[#141416] text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-5 sm:p-7">
          <p className="text-[14px] leading-relaxed text-[#D4D4D8] sm:text-[15px]">
            {t(ABOUT_COPY.intro)}
          </p>

          {/* Mission / Vision / Values */}
          <div className="grid gap-3.5 sm:grid-cols-3">
            {ABOUT_COPY.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              return (
                <div
                  key={pillar.id}
                  className="border border-[#262629] bg-[#141416] p-4"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center border border-[#F5C518]/60 text-[#F5C518]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="text-[14px] font-bold text-white">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#A1A1AA]">
                    {t(pillar.text)}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Dual Shift Timings */}
          <div className="border border-[#262629] bg-[#141416] p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] uppercase text-[#F5C518]">
              <Clock className="h-4 w-4" />
              <span>{t(ABOUT_COPY.modal.timingsTitle)}</span>
            </div>

            <div className="grid gap-3 text-[13px] sm:grid-cols-3">
              <div className="border border-[#262629] bg-[#0D0D0F] p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  {t(ABOUT_COPY.modal.morningLabel)}
                </p>
                <p className="mt-1 font-semibold text-white">
                  {t(GYM_INFO.morningShift)}
                </p>
              </div>
              <div className="border border-[#262629] bg-[#0D0D0F] p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  {t(ABOUT_COPY.modal.eveningLabel)}
                </p>
                <p className="mt-1 font-semibold text-white">
                  {t(GYM_INFO.eveningShift)}
                </p>
              </div>
              <div className="border border-[#262629] bg-[#0D0D0F] p-3">
                <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                  {t(ABOUT_COPY.modal.sundayLabel)}
                </p>
                <p className="mt-1 font-semibold text-[#A1A1AA]">
                  {t(GYM_INFO.sundayStatus)}
                </p>
              </div>
            </div>
          </div>

          {/* Address & Maps CTA */}
          <div className="flex flex-col gap-3 border-t border-[#262629] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-[13px] text-[#D4D4D8]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
              <span>{t(GYM_INFO.address)}</span>
            </div>

            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#F5C518] px-5 py-3 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
            >
              <span>{t(ABOUT_COPY.modal.mapsCta)}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
