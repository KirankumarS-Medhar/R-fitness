import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Award, ExternalLink, Star } from 'lucide-react';
import { GYM_INFO, HERO_COPY } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import type { GymStatus } from '../utils/gymHours';

interface HeroProps {
  status: GymStatus;
  pauseAutoSlide?: boolean;
}

const AUTO_SLIDE_MS = 4800;
const SWIPE_THRESHOLD_PX = 48;

export function Hero({ status, pauseAutoSlide = false }: HeroProps) {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerSeed, setTimerSeed] = useState(0);
  const [mobileFallback, setMobileFallback] = useState<Record<string, boolean>>(
    {},
  );
  const [desktopFailed, setDesktopFailed] = useState<Record<string, boolean>>(
    {},
  );
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [isDocHidden, setIsDocHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const slides = HERO_COPY.slides;
  const slide = slides[activeIndex];
  const isExternalPrimary = slide.primaryHref.startsWith('http');

  // Preload viewport-appropriate hero slide images so transitions never flash black
  useEffect(() => {
    const isDesktop =
      typeof window !== 'undefined' && window.innerWidth >= 1024;
    for (const s of slides) {
      const img = new Image();
      img.src = isDesktop ? s.desktopImage : s.mobileImage;
    }
  }, [slides]);

  // Track tab visibility
  useEffect(() => {
    const onVisibilityChange = () => setIsDocHidden(document.hidden);
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isPaused =
    pauseAutoSlide ||
    isHovered ||
    isTouching ||
    isFocusedInside ||
    isDocHidden ||
    prefersReducedMotion;

  const selectSlide = useCallback(
    (idx: number) => {
      const normalized = (idx + slides.length) % slides.length;
      setActiveIndex(normalized);
      setTimerSeed((prev) => prev + 1);
    },
    [slides.length],
  );

  // Automatic rotation timer (starts fresh after splash & resets cleanly on manual switch)
  useEffect(() => {
    if (isPaused) return;
    const id = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
      setTimerSeed((prev) => prev + 1);
    }, AUTO_SLIDE_MS);
    return () => window.clearTimeout(id);
  }, [activeIndex, isPaused, slides.length, timerSeed]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    setIsTouching(true);
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsTouching(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        selectSlide(activeIndex + 1);
      } else {
        selectSlide(activeIndex - 1);
      }
    }
  };

  const getAlt = (id: '01' | '02' | '03') =>
    id === '02'
      ? 'Indian female coach and client training with dumbbells in R FITNESS safe zone'
      : id === '03'
        ? 'R FITNESS Harihar modern gym interior with power rack, barbell, benches, and treadmills'
        : 'R FITNESS Harihar owner curling heavy matte-black dumbbells';

  const renderTabs = (extraClass: string) => (
    <div
      role="tablist"
      aria-label="Hero highlights"
      className={`inline-flex items-center gap-6 sm:gap-8 ${extraClass}`}
    >
      {slides.map((item, idx) => {
        const isSelected = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => selectSlide(idx)}
            className="group relative flex items-center gap-2 pb-1.5 text-left cursor-pointer"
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

            {/* Progress Bar Track */}
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 left-0 h-[2px] overflow-hidden bg-[#262629]"
            >
              {isSelected &&
                (prefersReducedMotion ? (
                  <span className="block h-full w-full bg-[#F5C518]" />
                ) : (
                  <span
                    key={`${activeIndex}-${timerSeed}-${pauseAutoSlide ? 'p' : 'r'}`}
                    className="hero-tab-progress-bar block h-full w-full bg-[#F5C518]"
                    style={{
                      animationDuration: `${AUTO_SLIDE_MS}ms`,
                      animationPlayState: isPaused ? 'paused' : 'running',
                    }}
                  />
                ))}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="home"
      aria-label="R FITNESS Harihar Hero"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusedInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusedInside(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        setIsTouching(false);
        touchStartRef.current = null;
      }}
      style={{ touchAction: 'pan-y' }}
      className="relative isolate flex w-full flex-col overflow-hidden bg-[#08080A] lg:h-[min(86vh,780px)] lg:min-h-[600px] lg:justify-between"
    >
      {/* Mobile (< lg): Zero-cutoff natural-aspect container with object-contain */}
      <div
        className="relative mx-auto w-full max-w-[540px] max-h-[420px] overflow-hidden bg-[#08080A] lg:hidden"
        style={{ aspectRatio: slide.mobileAspect }}
      >
        {slides.map((item, idx) => {
          const visible = idx === activeIndex;
          const useFallback = Boolean(mobileFallback[item.id]);
          const src = useFallback ? item.desktopImage : item.mobileImage;
          return (
            <img
              key={`mob-${item.id}-${useFallback ? 'fb' : 'nat'}`}
              src={src}
              alt={getAlt(item.id)}
              aria-hidden={!visible}
              loading="eager"
              fetchPriority={item.id === '01' ? 'high' : 'auto'}
              onError={() => {
                if (!useFallback) {
                  setMobileFallback((prev) => ({ ...prev, [item.id]: true }));
                }
              }}
              className={`absolute inset-0 h-full w-full bg-[#08080A] object-contain transition-opacity duration-500 ease-out ${
                visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              style={{ objectPosition: item.mobileObjectPosition }}
            />
          );
        })}
        {/* Very soft bottom fade into solid #08080A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#08080A] to-transparent"
        />
      </div>

      {/* Mobile Above-The-Fold Slide Tabs + Progress Bar directly below photo edge */}
      <div className="bg-[#08080A] px-4 pt-3 pb-1 sm:px-6 lg:hidden">
        {renderTabs('w-full border-b border-[#262629]/80 pb-2.5')}
      </div>

      {/* Desktop (lg+): Vivid 16:9 zero-cutoff images anchored right on #08080A */}
      <div className="pointer-events-none absolute inset-0 -z-20 hidden bg-[#08080A] lg:block">
        {slides.map((item, idx) => {
          const visible = idx === activeIndex;
          if (desktopFailed[item.id]) return null;
          return (
            <img
              key={`desk-${item.id}`}
              src={item.desktopImage}
              alt={getAlt(item.id)}
              aria-hidden={!visible}
              loading="eager"
              fetchPriority={item.id === '01' ? 'high' : 'auto'}
              onError={() =>
                setDesktopFailed((prev) => ({ ...prev, [item.id]: true }))
              }
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ease-out ${
                visible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ objectPosition: item.desktopObjectPosition }}
            />
          );
        })}
      </div>

      {/* Gentle left-edge blend + subtle bottom fade ONLY (keeps right photography bright & vivid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[44%] bg-gradient-to-r from-[#08080A]/85 via-[#08080A]/30 to-transparent lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-20 bg-gradient-to-t from-[#08080A] to-transparent lg:block"
      />

      {/* Desktop Vertical Edge Tagline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-5 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 xl:right-7 xl:flex"
      >
        <span className="h-12 w-[1px] bg-[#F5C518]/80" />
        <span className="writing-vertical-rl text-[10px] font-semibold tracking-[0.28em] text-[#E4E4E7] uppercase drop-shadow">
          {t(HERO_COPY.verticalTaglineTop)}
          <span className="mx-2 text-[#F5C518]">/</span>
          {t(HERO_COPY.verticalTaglineBottom)}
        </span>
        <span className="h-12 w-[1px] bg-[#F5C518]/80" />
      </div>

      {/* Content Block — strictly inside dark left zone on desktop */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center bg-[#08080A] px-4 pt-4 pb-8 sm:px-6 lg:bg-transparent lg:px-10 lg:py-12">
        <div className="max-w-[520px] xl:max-w-[560px]">
          {/* #1 Rated Badge (Slide 01) + Live IST Status Pill + Clickable Google Rating Badge */}
          {slide.id === '01' && (
            <div className="mb-2.5 flex">
              <span className="inline-flex max-w-full items-center gap-1.5 border border-[#F5C518]/80 bg-[#F5C518]/12 px-2.5 py-1 text-[10.5px] font-extrabold tracking-[0.12em] uppercase text-[#F5C518] sm:px-3 sm:text-[11px]">
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className={lang === 'kn' ? 'normal-case tracking-normal text-[12px] font-bold' : ''}>
                  {t(HERO_COPY.topRatedBadge)}
                </span>
              </span>
            </div>
          )}

          <div className="mb-3.5 flex flex-wrap items-center gap-2 sm:mb-5 sm:gap-2.5">
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 border border-[#262629] bg-[#0D0D0F] px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] sm:text-[12px]"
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
              <span className="font-medium text-[#E4E4E7]">
                {lang === 'en' ? status.detailEn : status.detailKn}
              </span>
            </div>

            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(HERO_COPY.trustBadgeAria)}
              className="inline-flex items-center gap-1.5 border border-[#262629] bg-[#141416] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:border-[#F5C518] sm:text-[12px]"
            >
              <Star className="h-3.5 w-3.5 fill-[#F5C518] text-[#F5C518]" />
              <span>{t(HERO_COPY.trustBadge)}</span>
              <ExternalLink className="h-3 w-3 text-[#A1A1AA]" />
            </a>
          </div>

          {/* Single Semantic H1 */}
          <h1
            className={`heading-display tracking-tight transition-opacity duration-300 ${
              lang === 'kn'
                ? 'text-[30px] sm:text-[42px] lg:text-[48px] xl:text-[54px]'
                : 'text-[42px] sm:text-[58px] lg:text-[72px] xl:text-[82px]'
            }`}
          >
            <span className="block text-white">{t(slide.headlineTop)}</span>
            <span className="block text-[#F5C518]">
              {t(slide.headlineAccent)}
            </span>
          </h1>

          {/* Concise Subtext */}
          <p className="mt-3 max-w-[440px] text-[14.5px] leading-relaxed text-[#D4D4D8] sm:mt-4 sm:text-[16px]">
            {t(slide.subtext)}
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3.5">
            <a
              href={slide.primaryHref}
              target={isExternalPrimary ? '_blank' : undefined}
              rel={isExternalPrimary ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#F5C518] px-6 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] sm:px-7"
            >
              <span>{t(slide.primaryCta)}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={slide.secondaryHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/35 bg-[#08080A]/65 px-6 py-3.5 text-[13px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] sm:px-7"
            >
              <span>{t(slide.secondaryCta)}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Bottom-Left Slide Tabs + Animated Progress Bar */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1400px] px-10 pb-8 lg:block">
        {renderTabs('border-t border-[#262629]/80 pt-3.5')}
      </div>
    </section>
  );
}
