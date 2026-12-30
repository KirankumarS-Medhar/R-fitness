import { useState } from 'react';
import { ArrowRight, ExternalLink, Star } from 'lucide-react';
import { GYM_INFO, HERO_COPY } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import type { GymStatus } from '../utils/gymHours';

interface HeroProps {
  status: GymStatus;
}

export function Hero({ status }: HeroProps) {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const slides = HERO_COPY.slides;
  const slide = slides[activeIndex];
  const isExternalPrimary = slide.primaryHref.startsWith('http');

  return (
    <section
      id="home"
      aria-label="R FITNESS Harihar Hero"
      className="relative isolate flex min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#08080A] sm:min-h-[650px] lg:min-h-[calc(100svh-72px)] lg:max-h-[820px]"
    >
      {/* Dynamic Background Photography — kept legible on both mobile and desktop */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[#08080A]">
        {!failedImages[slide.image] && (
          <img
            key={slide.id}
            src={slide.image}
            alt={
              slide.id === '02'
                ? 'Woman training in R FITNESS dedicated safe workout area'
                : slide.id === '03'
                  ? 'R FITNESS Harihar modern dark gym floor'
                  : 'Athlete lifting heavy dumbbells at R FITNESS Harihar'
            }
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [slide.image]: true }))
            }
            className="hero-photo h-full w-full object-cover brightness-[0.88] contrast-[1.08] transition-opacity duration-500"
            style={
              {
                '--hero-pos-mobile': slide.objectPositionMobile,
                '--hero-pos-desktop': slide.objectPositionDesktop,
              } as React.CSSProperties
            }
            fetchPriority="high"
          />
        )}
      </div>

      {/* Calibrated directional gradient scrims — clear athlete on right, crisp type on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#08080A] via-[#08080A]/78 to-[#08080A]/15 max-lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#08080A] via-[#08080A]/52 to-[#08080A]/35 lg:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-t from-[#08080A] to-transparent"
      />
      {/* Subtle warm top-right vignette anchor without neon/purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-[#08080A]/55 to-transparent"
      />

      {/* Desktop Vertical Edge Tagline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-6 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex xl:right-8"
      >
        <span className="h-14 w-[1px] bg-[#F5C518]/80" />
        <span className="writing-vertical-rl text-[10px] font-semibold tracking-[0.28em] text-[#D4D4D8] uppercase">
          {t(HERO_COPY.verticalTaglineTop)}
          <span className="mx-2 text-[#F5C518]">/</span>
          {t(HERO_COPY.verticalTaglineBottom)}
        </span>
        <span className="h-14 w-[1px] bg-[#F5C518]/80" />
      </div>

      {/* Main Content Container */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-4 pt-20 pb-8 sm:px-6 lg:justify-center lg:px-10 lg:py-16">
        <div className="max-w-[680px]">
          {/* Live IST Status Pill + Clickable Google Rating Badge */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5 sm:mb-6">
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 border border-[#262629] bg-[#0D0D0F]/92 px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] sm:text-[12px]"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full ${
                  status.isOpen
                    ? 'bg-[#F5C518] shadow-[0_0_8px_rgba(245,197,24,0.85)]'
                    : 'bg-[#71717A]'
                }`}
              />
              <span
                className={
                  status.isOpen ? 'text-[#F5C518]' : 'text-[#D4D4D8]'
                }
              >
                {lang === 'en' ? status.statusEn : status.statusKn}
              </span>
              <span className="text-[#52525B]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#E4E4E7] font-medium">
                {lang === 'en' ? status.detailEn : status.detailKn}
              </span>
            </div>

            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(HERO_COPY.trustBadgeAria)}
              className="inline-flex items-center gap-1.5 border border-[#262629] bg-[#141416]/92 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#F5C518] sm:text-[12px]"
            >
              <Star className="h-3.5 w-3.5 fill-[#F5C518] text-[#F5C518]" />
              <span>{t(HERO_COPY.trustBadge)}</span>
              <ExternalLink className="h-3 w-3 text-[#A1A1AA]" />
            </a>
          </div>

          {/* Single Semantic H1 */}
          <h1
            className={`heading-display tracking-tight ${
              lang === 'kn'
                ? 'text-[34px] sm:text-[46px] lg:text-[58px]'
                : 'text-[48px] sm:text-[66px] lg:text-[84px] xl:text-[92px]'
            }`}
          >
            <span className="block text-white">{t(slide.headlineTop)}</span>
            <span className="block text-[#F5C518]">
              {t(slide.headlineAccent)}
            </span>
          </h1>

          {/* Concise Subtext */}
          <p className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-[#D4D4D8] sm:mt-5 sm:text-[17px]">
            {t(slide.subtext)}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={slide.primaryHref}
              target={isExternalPrimary ? '_blank' : undefined}
              rel={isExternalPrimary ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center gap-2.5 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] sm:px-7"
            >
              <span>{t(slide.primaryCta)}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={slide.secondaryHref}
              className="inline-flex items-center justify-center gap-2 border border-white/35 bg-[#08080A]/55 px-6 py-3.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] sm:px-7"
            >
              <span>{t(slide.secondaryCta)}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-Left Slide Tabs: 01 / 02 / 03 */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-6 sm:px-6 lg:px-10 lg:pb-8">
        <div
          role="tablist"
          aria-label="Hero highlights"
          className="inline-flex items-center gap-5 border-t border-[#262629]/80 pt-3.5 sm:gap-8"
        >
          {slides.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className="group relative flex items-center gap-2 pb-1 text-left cursor-pointer"
              >
                <span
                  className={`text-[15px] font-extrabold tabular-nums transition-colors ${
                    isSelected
                      ? 'text-[#F5C518]'
                      : 'text-[#71717A] group-hover:text-white'
                  }`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.id}
                </span>
                <span
                  className={`hidden text-[11px] font-medium tracking-[0.04em] uppercase transition-colors sm:inline ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#71717A] group-hover:text-[#D4D4D8]'
                  } ${lang === 'kn' ? 'normal-case tracking-normal text-[12px]' : ''}`}
                >
                  {t(item.tabLabel)}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#F5C518] transition-transform duration-200 origin-left ${
                    isSelected ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive object-position rule wired to siteAssets.ts */}
      <style>{`
        .hero-photo {
          object-position: var(--hero-pos-mobile, center 18%);
        }
        @media (min-width: 1024px) {
          .hero-photo {
            object-position: var(--hero-pos-desktop, 72% 20%);
          }
        }
      `}</style>
    </section>
  );
}
