import { useCallback, useEffect, useState } from 'react';
import { SITE_ASSETS } from '../config/siteAssets';
import { HERO_COPY } from '../config/siteData';

const SPLASH_DURATION_MS = 2000;
const FADE_OUT_MS = 450;
const SPLASH_SESSION_KEY = 'r_fitness_splash_seen_v1';

interface SplashScreenProps {
  onActiveChange: (active: boolean) => void;
}

export function shouldShowSplash(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname.replace(/\/+$/, '') === '/owner') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
  } catch {
    return true;
  }
}

function markSplashSeen() {
  try {
    window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function SplashScreen({ onActiveChange }: SplashScreenProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() =>
    shouldShowSplash() ? 'visible' : 'done',
  );
  const [logoFailed, setLogoFailed] = useState(false);

  const dismiss = useCallback(() => {
    markSplashSeen();
    setPhase((prev) => (prev === 'done' ? 'done' : 'fading'));
  }, []);

  // Preload all 3 Hero images matching current viewport while splash plays
  useEffect(() => {
    if (phase === 'done') {
      onActiveChange(false);
      return;
    }

    onActiveChange(true);
    const isDesktop = window.innerWidth >= 1024;
    for (const slide of HERO_COPY.slides) {
      const img = new Image();
      img.src = isDesktop ? slide.desktopImage : slide.mobileImage;
    }
  }, [phase, onActiveChange]);

  // 2-second auto-dismiss timer
  useEffect(() => {
    if (phase !== 'visible') return;
    const timer = window.setTimeout(() => {
      dismiss();
    }, SPLASH_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [phase, dismiss]);

  // Smooth fade-out completion
  useEffect(() => {
    if (phase !== 'fading') return;
    const timer = window.setTimeout(() => {
      setPhase('done');
      onActiveChange(false);
    }, FADE_OUT_MS);
    return () => window.clearTimeout(timer);
  }, [phase, onActiveChange]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Loading R FITNESS Harihar"
      className={`print:hidden fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080A] transition-opacity ease-out ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_OUT_MS}ms` }}
    >
      {/* Subtle radial gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,197,24,0.16)_0%,rgba(8,8,10,0)_70%)] sm:h-96 sm:w-96"
      />

      <div className="relative flex flex-col items-center px-6">
        {/* Refined pure white rounded emblem card preserving exact gold + black logo */}
        <div className="flex aspect-square w-40 items-center justify-center overflow-hidden rounded-2xl bg-white p-3 ring-2 ring-[#F5C518]/40 shadow-[0_0_50px_rgba(245,197,24,0.18)] sm:w-52 sm:p-4">
          {!logoFailed ? (
            <img
              src={SITE_ASSETS.gymLogo}
              alt="R FITNESS Logo"
              loading="eager"
              fetchPriority="high"
              onError={() => setLogoFailed(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="inline-flex items-baseline gap-1 select-none">
              <span
                className="text-[48px] leading-none font-extrabold italic text-[#F5C518]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                R
              </span>
              <span
                className="text-[32px] leading-none font-extrabold italic text-[#08080A]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                FITNESS
              </span>
            </span>
          )}
        </div>

        {/* Subtle tracked location caption */}
        <p className="mt-5 text-[11px] font-semibold tracking-[0.38em] uppercase text-[#A1A1AA]">
          HARIHAR
        </p>

        {/* Sleek 2-second gold progress bar */}
        <div
          aria-hidden="true"
          className="mt-4 h-[2px] w-40 overflow-hidden bg-[#262629] sm:w-52"
        >
          <span
            className="splash-progress-bar block h-full w-full bg-[#F5C518]"
            style={{ animationDuration: `${SPLASH_DURATION_MS}ms` }}
          />
        </div>
      </div>

      {/* Discreet accessible Skip button */}
      <button
        type="button"
        onClick={dismiss}
        className="fixed right-5 bottom-5 border border-[#262629] bg-[#141416]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.1em] uppercase text-[#A1A1AA] transition-colors hover:border-[#F5C518] hover:text-white cursor-pointer sm:right-8 sm:bottom-7"
      >
        Skip
      </button>
    </div>
  );
}
