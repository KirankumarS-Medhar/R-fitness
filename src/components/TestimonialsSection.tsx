import { ExternalLink, Star } from 'lucide-react';
import {
  GYM_INFO,
  TESTIMONIALS_COPY,
  TESTIMONIALS_DATA,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

const STAR_INDICES = [0, 1, 2, 3, 4] as const;

export function TestimonialsSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-[#262629] bg-[#08080A]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
              {t(TESTIMONIALS_COPY.eyebrow)}
            </p>
            <h2
              id="testimonials-heading"
              className={`heading-display mt-1.5 ${
                lang === 'kn'
                  ? 'text-[30px] sm:text-[36px]'
                  : 'text-[40px] sm:text-[48px] lg:text-[54px]'
              }`}
            >
              <span className="text-white">
                {t(TESTIMONIALS_COPY.headlineTop)}{' '}
              </span>
              <span className="text-[#F5C518]">
                {t(TESTIMONIALS_COPY.headlineAccent)}
              </span>
            </h2>
          </div>

          <a
            href={GYM_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border border-[#F5C518]/60 bg-[#141416] px-4 py-2.5 text-[12.5px] font-bold text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
          >
            <Star className="h-4 w-4 fill-[#F5C518] text-[#F5C518]" />
            <span>{t(TESTIMONIALS_COPY.ratingPill)}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#A1A1AA]" />
          </a>
        </div>

        {/* Cards Grid: 4 balanced cards on desktop, clean stacked on mobile */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {TESTIMONIALS_DATA.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between border border-[#262629] bg-[#141416] p-5"
            >
              <div>
                <div className="mb-3 flex items-center gap-1" aria-label="5 out of 5 stars">
                  {STAR_INDICES.map((idx) => (
                    <Star
                      key={idx}
                      aria-hidden="true"
                      className="h-3.5 w-3.5 fill-[#F5C518] text-[#F5C518]"
                    />
                  ))}
                </div>

                <p
                  className={`text-[13.5px] leading-relaxed text-[#E4E4E7] ${
                    lang === 'kn' ? 'not-italic' : ''
                  }`}
                >
                  “{t(item.quote)}”
                </p>
              </div>

              <div className="mt-5 border-t border-[#262629] pt-3.5">
                <p className="text-[12.5px] font-bold text-white">
                  {t(item.authorLabel)}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold tracking-[0.04em] text-[#F5C518]">
                  {t(item.focusTag)}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Caption + Google CTA */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-[#71717A]">
            {t(TESTIMONIALS_COPY.sampleNote)}
          </p>

          <a
            href={GYM_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border border-white/25 bg-transparent px-5 py-2.5 text-[12px] font-bold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
          >
            <span>{t(TESTIMONIALS_COPY.googleCta)}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
