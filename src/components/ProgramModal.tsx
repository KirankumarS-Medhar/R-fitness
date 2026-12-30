import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  PROGRAMS_COPY,
  PROGRAMS_DATA,
  type ProgramId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

export type ProgramModalState =
  | { open: false }
  | { open: true; mode: 'all' }
  | { open: true; mode: 'detail'; programId: ProgramId };

interface ProgramModalProps {
  state: ProgramModalState;
  onClose: () => void;
  onSelectProgram: (id: ProgramId) => void;
  onShowAll: () => void;
}

export function ProgramModal({
  state,
  onClose,
  onSelectProgram,
  onShowAll,
}: ProgramModalProps) {
  const { lang, t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!state.open) return;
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
  }, [state.open, onClose]);

  if (!state.open) return null;

  const selectedProgram =
    state.mode === 'detail'
      ? PROGRAMS_DATA.find((p) => p.id === state.programId) ?? PROGRAMS_DATA[0]
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#262629] bg-[#0D0D0F] shadow-2xl shadow-black">
        {/* Top Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#262629] bg-[#0D0D0F] px-5 py-4 sm:px-7">
          {state.mode === 'detail' ? (
            <button
              type="button"
              onClick={onShowAll}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#A1A1AA] transition-colors hover:text-[#F5C518] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t(PROGRAMS_COPY.modal.backToList)}</span>
            </button>
          ) : (
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F5C518]">
              {t(PROGRAMS_COPY.eyebrow)}
            </span>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t(PROGRAMS_COPY.modal.closeAria)}
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#262629] bg-[#141416] text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* All Programs Directory View */}
        {state.mode === 'all' && (
          <div className="p-5 sm:p-7">
            <h2
              id="program-modal-title"
              className="heading-display text-[30px] text-white sm:text-[36px]"
            >
              {t(PROGRAMS_COPY.modal.allTitle)}
            </h2>
            <p className="mt-2 max-w-xl text-[14px] text-[#A1A1AA]">
              {t(PROGRAMS_COPY.modal.allSubtitle)}
            </p>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {PROGRAMS_DATA.map((program) => (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => onSelectProgram(program.id)}
                  className="group flex overflow-hidden border border-[#262629] bg-[#141416] text-left transition-colors hover:border-[#F5C518] cursor-pointer"
                >
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-[#08080A]">
                    <img
                      src={program.image}
                      alt={t(program.title)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <span className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#F5C518]">
                        {t(program.shortTag)}
                      </span>
                      <h3 className="mt-0.5 text-[15px] font-bold text-white">
                        {t(program.title)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[12px] text-[#A1A1AA]">
                        {t(program.summary)}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Single Program Detail View */}
        {state.mode === 'detail' && selectedProgram && (
          <div>
            {/* Hero Image Banner */}
            <div className="relative h-56 w-full overflow-hidden bg-[#08080A] sm:h-72">
              <img
                src={selectedProgram.image}
                alt={t(selectedProgram.title)}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/35 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-7 sm:right-7">
                <span className="inline-flex items-center gap-1.5 border border-[#F5C518]/50 bg-[#08080A]/80 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#F5C518]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t(selectedProgram.coachTag)}
                </span>
                <h2
                  id="program-modal-title"
                  className="heading-display mt-2 text-[32px] text-white sm:text-[42px]"
                >
                  {t(selectedProgram.title)}
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 p-5 sm:p-7">
              <p className="text-[14.5px] leading-relaxed text-[#D4D4D8] sm:text-[15.5px]">
                {t(selectedProgram.description)}
              </p>

              {/* Focus Bullets */}
              <div>
                <h3 className="text-[12px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                  {t(PROGRAMS_COPY.modal.focusHeading)}
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedProgram.focusPoints[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 border border-[#262629] bg-[#141416] p-3 text-[13px] leading-snug text-[#E4E4E7]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shift Availability */}
              <div className="flex items-center gap-3 border border-[#262629] bg-[#141416] px-4 py-3 text-[13px]">
                <Clock className="h-4 w-4 shrink-0 text-[#F5C518]" />
                <div>
                  <span className="font-semibold text-white">
                    {t(PROGRAMS_COPY.modal.shiftsLabel)}:{' '}
                  </span>
                  <span className="text-[#D4D4D8]">
                    {t(selectedProgram.shifts)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 border-t border-[#262629] pt-5 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(t(selectedProgram.whatsappMsg))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
                >
                  <span>{t(PROGRAMS_COPY.modal.enquireCta)}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#membership"
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center border border-[#262629] bg-[#141416] px-6 py-3.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
                >
                  {t(PROGRAMS_COPY.modal.membershipCta)}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
