import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  TRANSFORMATIONS_COPY,
  TRANSFORMATIONS_DATA,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

export function TransformationsSection() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);

  const story = TRANSFORMATIONS_DATA[activeIndex];

  const handleStoryChange = (idx: number) => {
    setActiveIndex(idx);
    setPosition(50);
  };

  return (
    <section
      id="transformations"
      aria-labelledby="transformations-heading"
      className="border-b border-[#262629] bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Section Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
              {t(TRANSFORMATIONS_COPY.eyebrow)}
            </p>
            <h2
              id="transformations-heading"
              className={`heading-display mt-1.5 ${
                lang === 'kn'
                  ? 'text-[30px] sm:text-[36px]'
                  : 'text-[40px] sm:text-[48px] lg:text-[54px]'
              }`}
            >
              <span className="text-white">
                {t(TRANSFORMATIONS_COPY.headlineTop)}{' '}
              </span>
              <span className="text-[#F5C518]">
                {t(TRANSFORMATIONS_COPY.headlineAccent)}
              </span>
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              {t(TRANSFORMATIONS_COPY.subtitle)}
            </p>
          </div>

          {/* 01 / 02 Story Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Transformation stories"
            className="inline-flex shrink-0 items-center gap-5 border-b border-[#262629] pb-2"
          >
            {TRANSFORMATIONS_DATA.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleStoryChange(idx)}
                  className="group relative flex items-center gap-2 pb-1 cursor-pointer"
                >
                  <span
                    className={`text-[18px] font-extrabold tabular-nums transition-colors ${
                      selected
                        ? 'text-[#F5C518]'
                        : 'text-[#71717A] group-hover:text-white'
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.id}
                  </span>
                  <span
                    className={`hidden text-[11px] font-semibold tracking-[0.04em] uppercase sm:inline ${
                      selected
                        ? 'text-white'
                        : 'text-[#71717A] group-hover:text-[#D4D4D8]'
                    } ${lang === 'kn' ? 'normal-case tracking-normal text-[12px]' : ''}`}
                  >
                    {t(item.duration)}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-[9px] left-0 h-[2px] bg-[#F5C518] transition-transform duration-200 origin-left ${
                      selected ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 2-Column Split: Slider Left (6 cols) / Story Right (6 cols) */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Interactive Before / After Comparison Slider */}
          <div className="lg:col-span-6">
            <div
              className="relative aspect-[4/3] w-full select-none overflow-hidden border border-[#262629] bg-[#08080A] sm:aspect-[5/4]"
              style={{ touchAction: 'pan-y' }}
            >
              {/* Base AFTER image (full frame) */}
              <img
                src={story.afterImage}
                alt={`${t(story.title)} — ${t(TRANSFORMATIONS_COPY.afterLabel)}`}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover contrast-[1.05]"
                style={{ objectPosition: story.afterPosition }}
              />

              {/* Clipped BEFORE overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src={story.beforeImage}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover grayscale-[0.45] brightness-[0.86]"
                  style={{ objectPosition: story.beforePosition }}
                />
              </div>

              {/* Subtle top vignette for crisp pill contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#08080A]/65 to-transparent"
              />

              {/* Corner Pills */}
              <span className="pointer-events-none absolute top-3.5 left-3.5 border border-white/25 bg-[#08080A]/88 px-2.5 py-1 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white">
                {t(TRANSFORMATIONS_COPY.beforeLabel)}
              </span>
              <span className="pointer-events-none absolute top-3.5 right-3.5 bg-[#F5C518] px-2.5 py-1 text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#08080A]">
                {t(TRANSFORMATIONS_COPY.afterLabel)}
              </span>

              {/* Vertical Gold Divider + Circular Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[#F5C518] shadow-[0_0_12px_rgba(245,197,24,0.45)]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#08080A] bg-[#F5C518] text-[#08080A] shadow-lg shadow-black/60">
                  <ChevronLeft className="h-4 w-4 -mr-1" />
                  <ChevronRight className="h-4 w-4 -ml-1" />
                </div>
              </div>

              {/* Accessible Range Control (mouse drag, touch thumb, arrow keys) */}
              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={t(TRANSFORMATIONS_COPY.sliderAria)}
                className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <p className="mt-2.5 text-[11.5px] text-[#71717A]">
              {t(story.caption)}
            </p>
          </div>

          {/* Story Details Panel */}
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="border border-[#F5C518]/60 bg-[#141416] px-3 py-1 text-[11px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                {t(story.goalBadge)}
              </span>
              <span className="border border-[#262629] bg-[#141416] px-3 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase text-[#D4D4D8]">
                {t(story.duration)}
              </span>
            </div>

            <h3
              className={`heading-display text-white ${
                lang === 'kn' ? 'text-[26px] sm:text-[32px]' : 'text-[34px] sm:text-[40px]'
              }`}
            >
              {t(story.title)}
            </h3>

            {/* Practical Focus Bullets */}
            <div>
              <p className="text-[11.5px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
                {t(TRANSFORMATIONS_COPY.focusHeading)}
              </p>
              <ul className="mt-3 space-y-2.5">
                {story.focusPoints[lang].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 border border-[#262629] bg-[#141416] px-3.5 py-2.5 text-[13.5px] leading-snug text-[#E4E4E7]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quote */}
            <blockquote
              className={`border-l-2 border-[#F5C518] bg-[#141416]/70 py-3 pr-4 pl-4 text-[13.5px] leading-relaxed text-[#D4D4D8] ${
                lang === 'kn' ? 'not-italic' : 'italic'
              }`}
            >
              <Quote className="mb-1 h-4 w-4 text-[#F5C518]" aria-hidden="true" />
              <p>{t(story.quote)}</p>
            </blockquote>

            {/* CTAs */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <a
                href="#membership"
                className="inline-flex items-center justify-center gap-2 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
              >
                <span>{t(TRANSFORMATIONS_COPY.primaryCta)}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(t(story.whatsappMsg))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/30 bg-transparent px-6 py-3.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
              >
                <span>{t(TRANSFORMATIONS_COPY.secondaryCta)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
