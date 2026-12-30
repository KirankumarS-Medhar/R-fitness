import { ArrowRight, ChevronRight } from 'lucide-react';
import {
  NAV_COPY,
  PROGRAMS_COPY,
  PROGRAMS_DATA,
  type ProgramId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface ProgramsSectionProps {
  onSelectProgram: (id: ProgramId) => void;
  onViewAll: () => void;
}

export function ProgramsSection({
  onSelectProgram,
  onViewAll,
}: ProgramsSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <div id="programs" className="flex h-full flex-col justify-between">
      {/* Header Row */}
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
            {t(PROGRAMS_COPY.eyebrow)}
          </p>
          <h2
            className={`heading-display mt-1 text-white ${
              lang === 'kn' ? 'text-[26px] sm:text-[30px]' : 'text-[34px] sm:text-[38px]'
            }`}
          >
            {t(PROGRAMS_COPY.title)}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex shrink-0 items-center gap-1.5 border-b border-[#F5C518]/60 pb-1 text-[12px] font-bold tracking-[0.08em] uppercase text-[#F5C518] transition-colors hover:border-[#F5C518] hover:text-white cursor-pointer"
        >
          <span>{t(PROGRAMS_COPY.viewAll)}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Desktop: crisp 5-card photo row */}
      <div className="hidden flex-1 grid-cols-5 gap-2.5 lg:grid">
        {PROGRAMS_DATA.map((program) => (
          <button
            key={program.id}
            type="button"
            onClick={() => onSelectProgram(program.id)}
            className="group relative flex min-h-[250px] flex-col justify-end overflow-hidden border border-[#262629] bg-[#141416] text-left transition-colors hover:border-[#F5C518] cursor-pointer"
          >
            <img
              src={program.image}
              alt={t(program.title)}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/55 to-[#08080A]/15 transition-opacity group-hover:via-[#08080A]/45"
            />
            <div className="relative z-10 p-2.5">
              <span className="block h-[2px] w-5 bg-[#F5C518] transition-all duration-200 group-hover:w-8" />
              <h3 className="mt-2 text-[12.5px] font-bold leading-tight text-white">
                {t(program.title)}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Mobile: 5 stacked horizontal list cards + full-width JOIN NOW */}
      <div className="flex flex-col gap-2.5 lg:hidden">
        {PROGRAMS_DATA.map((program) => (
          <button
            key={program.id}
            type="button"
            onClick={() => onSelectProgram(program.id)}
            className="group flex items-center gap-3.5 overflow-hidden border border-[#262629] bg-[#141416] p-2 pr-3.5 text-left transition-colors hover:border-[#F5C518] cursor-pointer"
          >
            <div className="h-[72px] w-[78px] shrink-0 overflow-hidden bg-[#08080A]">
              <img
                src={program.image}
                alt={t(program.title)}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="min-w-0 flex-1 py-0.5">
              <p className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#F5C518]">
                {t(program.shortTag)}
              </p>
              <h3 className="mt-0.5 line-clamp-2 text-[14.5px] font-bold leading-snug text-white">
                {t(program.title)}
              </h3>
              <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#A1A1AA]">
                {t(program.summary)}
              </p>
            </div>

            <ChevronRight className="h-4.5 w-4.5 shrink-0 text-[#F5C518]" />
          </button>
        ))}

        <a
          href="#membership"
          className="mt-2 flex w-full items-center justify-center gap-2 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
        >
          <span>{t(NAV_COPY.joinNow)}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
