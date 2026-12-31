import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Star,
  Target,
  Users,
} from 'lucide-react';
import { SITE_ASSETS } from '../config/siteAssets';
import { ABOUT_COPY, buildWhatsAppUrl } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface AboutSectionProps {
  onKnowMore: () => void;
}

const STAT_ICONS = {
  rating: Star,
  reviews: Users,
  ladies: ShieldCheck,
} as const;

const PILLAR_ICONS = {
  mission: Target,
  vision: Compass,
  values: ShieldCheck,
} as const;

export function AboutSection({ onKnowMore }: AboutSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <div id="about" className="flex flex-col">
      {/* Desktop: side-by-side photo + content inside 54% band; Mobile: headline/intro/photo stacked */}
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-0">
        {/* Left gym floor visual with subtle angled gold edge on desktop */}
        <div className="relative order-2 overflow-hidden bg-[#141416] lg:order-1 lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[340px]">
            <img
              src={SITE_ASSETS.aboutGym}
              alt="R FITNESS Harihar spotless modern gym interior with power rack, barbell, and dumbbells"
              loading="lazy"
              className="about-slant-clip h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0D0D0F]/55"
            />
          </div>

          {/* Subtle angled gold divider on desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-10 lg:block"
          >
            <polygon points="100,0 100,100 10,100" fill="#0D0D0F" />
            <line
              x1="96"
              y1="0"
              x2="12"
              y2="100"
              stroke="#F5C518"
              strokeWidth="3"
              strokeOpacity="0.9"
            />
          </svg>
        </div>

        {/* Copy + Know More + Stats */}
        <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-7 lg:py-6 lg:pr-7 lg:pl-5">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
              {t(ABOUT_COPY.eyebrow)}
            </p>
            <h2
              className={`heading-display mt-2 ${
                lang === 'kn'
                  ? 'text-[28px] sm:text-[34px]'
                  : 'text-[36px] sm:text-[42px] xl:text-[46px]'
              }`}
            >
              <span className="text-white">{t(ABOUT_COPY.headlineTop)} </span>
              <span className="text-[#F5C518]">
                {t(ABOUT_COPY.headlineAccent)}
              </span>
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#A1A1AA] sm:text-[14px]">
              {t(ABOUT_COPY.intro)}
            </p>

            <button
              type="button"
              onClick={onKnowMore}
              className="mt-5 inline-flex items-center gap-2 border border-[#F5C518] bg-transparent px-4 py-2.5 text-[12px] font-bold tracking-[0.08em] uppercase text-[#F5C518] transition-colors hover:bg-[#F5C518] hover:text-[#08080A] cursor-pointer"
            >
              <span>{t(ABOUT_COPY.knowMore)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Desktop 3 Stat Blocks */}
          <div className="mt-6 hidden grid-cols-3 gap-2.5 lg:grid">
            {ABOUT_COPY.stats.map((stat) => {
              const Icon = STAT_ICONS[stat.id as keyof typeof STAT_ICONS];
              const valueText =
                typeof stat.value === 'string' ? stat.value : t(stat.value);
              return (
                <div
                  key={stat.id}
                  className="border border-[#262629] bg-[#141416] p-3"
                >
                  <div className="mb-2 inline-flex h-7 w-7 items-center justify-center border border-[#F5C518]/65 text-[#F5C518]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <p
                    className={`font-extrabold leading-none text-white ${
                      lang === 'kn' && typeof stat.value !== 'string'
                        ? 'text-[16px]'
                        : 'text-[22px] tracking-tight'
                    }`}
                    style={
                      lang === 'kn' && typeof stat.value !== 'string'
                        ? undefined
                        : { fontFamily: 'var(--font-display)' }
                    }
                  >
                    {valueText}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#A1A1AA]">
                    {t(stat.label)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile-only: Mission / Vision / Values + 3-column stat bar */}
      <div className="mt-6 space-y-5 lg:hidden">
        <div className="grid gap-3">
          {ABOUT_COPY.pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            return (
              <div
                key={pillar.id}
                className="flex items-start gap-3.5 border border-[#262629] bg-[#141416] p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#F5C518]/70 bg-[#0D0D0F] text-[#F5C518]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold text-white">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {t(pillar.text)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ABOUT_COPY.stats.map((stat) => {
            const Icon = STAT_ICONS[stat.id as keyof typeof STAT_ICONS];
            const valueText =
              typeof stat.value === 'string' ? stat.value : t(stat.value);
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center border border-[#262629] bg-[#141416] px-2 py-3 text-center"
              >
                <Icon className="mb-1.5 h-4 w-4 text-[#F5C518]" />
                <p
                  className={`font-extrabold leading-tight text-white ${
                    typeof stat.value !== 'string'
                      ? 'text-[14px] sm:text-[16px]'
                      : 'text-[22px]'
                  }`}
                  style={
                    typeof stat.value !== 'string' && lang === 'kn'
                      ? undefined
                      : { fontFamily: 'var(--font-display)' }
                  }
                >
                  {valueText}
                </p>
                <p className="mt-1 text-[10.5px] leading-tight text-[#A1A1AA]">
                  {t(stat.label)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Compact Ladies Separate Safe Zone spotlight strip (renders right below
 * the About + Programs asymmetric band on desktop and stacked on mobile).
 */
export function LadiesSafeZoneStrip() {
  const { t } = useLanguage();
  const copy = ABOUT_COPY.ladiesSpotlight;

  return (
    <div className="overflow-hidden border border-[#262629] bg-[#141416]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
          {/* Thumbnail */}
          <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#08080A] sm:h-24 sm:w-32">
            <img
              src={SITE_ASSETS.ladiesZone}
              alt="Indian female coach and client training together in R FITNESS separate ladies safe zone"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#F5C518]">
              <ShieldCheck className="h-4 w-4" />
              <span>{t(copy.badge)}</span>
            </div>
            <h3 className="mt-1 text-[17px] font-bold leading-snug text-white sm:text-[18px]">
              {t(copy.title)}
            </h3>
            <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[#A1A1AA]">
              {t(copy.body)}
            </p>
          </div>
        </div>

        <div className="border-t border-[#262629] p-4 sm:border-t-0 sm:border-l sm:px-6 sm:py-5">
          <a
            href={buildWhatsAppUrl(t(copy.whatsappMsg))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap bg-[#F5C518] px-5 py-3 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] sm:w-auto"
          >
            <span>{t(copy.cta)}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
