import { ArrowRight, Clock } from 'lucide-react';
import {
  TRAINERS_COPY,
  TRAINERS_DATA,
  type TrainerId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface TrainersSectionProps {
  onSelectTrainer: (id: TrainerId) => void;
}

export function TrainersSection({ onSelectTrainer }: TrainersSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="trainers"
      aria-labelledby="trainers-heading"
      className="border-b border-[#262629] bg-[#08080A]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Section Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
              {t(TRAINERS_COPY.eyebrow)}
            </p>
            <h2
              id="trainers-heading"
              className={`heading-display mt-1.5 ${
                lang === 'kn'
                  ? 'text-[30px] sm:text-[36px]'
                  : 'text-[40px] sm:text-[48px] lg:text-[54px]'
              }`}
            >
              <span className="text-white">{t(TRAINERS_COPY.headlineTop)} </span>
              <span className="text-[#F5C518]">
                {t(TRAINERS_COPY.headlineAccent)}
              </span>
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              {t(TRAINERS_COPY.subtitle)}
            </p>
          </div>

          <p className="max-w-xs border-l border-[#F5C518]/50 pl-3 text-[11.5px] leading-snug text-[#71717A] md:text-right md:border-l-0 md:border-r md:pl-0 md:pr-3">
            {t(TRAINERS_COPY.demoNotice)}
          </p>
        </div>

        {/* Cards Grid: Stacked on mobile, 3-column portraits on desktop */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {TRAINERS_DATA.map((trainer) => (
            <button
              key={trainer.id}
              type="button"
              onClick={() => onSelectTrainer(trainer.id)}
              className="group relative flex w-full flex-col overflow-hidden border border-[#262629] bg-[#141416] text-left transition-colors duration-200 hover:border-[#F5C518] cursor-pointer focus-visible:outline-[#F5C518]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D0D0F]">
                <img
                  src={trainer.image}
                  alt={`${t(trainer.name)} — ${t(trainer.role)}`}
                  loading="lazy"
                  className="h-full w-full object-cover contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.04]"
                  style={{ objectPosition: trainer.objectPosition }}
                />

                {/* Smooth dark scrim so face stays bright & text stays crisp */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/52 to-transparent"
                />

                {/* Top badge */}
                <span className="absolute top-3.5 left-3.5 border border-[#F5C518]/50 bg-[#08080A]/85 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                  {t(trainer.badge)}
                </span>

                {/* Bottom card overlay content */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p
                    className={`text-[11px] font-bold tracking-[0.12em] uppercase text-[#F5C518] ${
                      lang === 'kn' ? 'normal-case tracking-normal text-[12px]' : ''
                    }`}
                  >
                    {t(trainer.role)}
                  </p>
                  <h3
                    className={`mt-1 font-extrabold leading-tight text-white ${
                      lang === 'kn' ? 'text-[20px]' : 'text-[26px] tracking-tight'
                    }`}
                    style={
                      lang === 'kn'
                        ? undefined
                        : { fontFamily: 'var(--font-display)', fontStyle: 'italic' }
                    }
                  >
                    {t(trainer.name)}
                  </h3>

                  {/* Specialization chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {trainer.specialties[lang].map((chip) => (
                      <span
                        key={chip}
                        className="border border-white/20 bg-[#08080A]/75 px-2 py-0.5 text-[11px] font-medium text-[#E4E4E7]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  {/* Shift + CTA row */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3 text-[12px]">
                    <span className="inline-flex items-center gap-1.5 text-[#D4D4D8]">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#F5C518]" />
                      <span className="truncate">{t(trainer.shifts)}</span>
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1 font-bold tracking-[0.06em] uppercase text-[#F5C518] transition-transform duration-200 group-hover:translate-x-0.5">
                      <span>{t(TRAINERS_COPY.viewProfile)}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
