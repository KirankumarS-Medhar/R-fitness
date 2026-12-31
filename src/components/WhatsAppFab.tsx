import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_FAB_COPY } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface WhatsAppFabProps {
  hidden?: boolean;
}

function isFormFieldFocused(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

export function WhatsAppFab({ hidden = false }: WhatsAppFabProps) {
  const { t } = useLanguage();
  const [inputFocused, setInputFocused] = useState(false);
  const [hideAtHeroMobile, setHideAtHeroMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.innerWidth < 640 && window.scrollY < 160
      : false,
  );

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      if (isFormFieldFocused(e.target)) {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        setInputFocused(isFormFieldFocused(document.activeElement));
      }, 60);
    };
    const syncScroll = () => {
      setHideAtHeroMobile(window.innerWidth < 640 && window.scrollY < 160);
    };

    syncScroll();
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
    };
  }, []);

  if (hidden || inputFocused) return null;

  return (
    <a
      href={buildWhatsAppUrl(t(WHATSAPP_FAB_COPY.message))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(WHATSAPP_FAB_COPY.aria)}
      tabIndex={hideAtHeroMobile ? -1 : 0}
      aria-hidden={hideAtHeroMobile}
      className={`no-print fixed right-3.5 bottom-3.5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5C518] bg-[#08080A]/95 text-[#F5C518] shadow-md shadow-black/70 transition-all duration-200 hover:bg-[#F5C518] hover:text-[#08080A] sm:right-6 sm:bottom-6 sm:h-12 sm:w-auto sm:gap-2 sm:rounded-none sm:px-4 sm:opacity-100 sm:pointer-events-auto sm:translate-y-0 ${
        hideAtHeroMobile
          ? 'opacity-0 pointer-events-none translate-y-2'
          : 'opacity-100 pointer-events-auto translate-y-0'
      }`}
    >
      {/* Crisp recognizable WhatsApp phone-in-bubble SVG */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-4.5 w-4.5 shrink-0 sm:h-5 sm:w-5"
      >
        <path
          d="M12 2.25A9.75 9.75 0 0 0 3.55 16.9L2.25 21.75l4.98-1.3A9.75 9.75 0 1 0 12 2.25Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.85 8.15c-.22-.48-.44-.49-.65-.5h-.56c-.2 0-.52.08-.79.37-.27.29-1.04 1.01-1.04 2.47s1.07 2.86 1.22 3.06c.15.2 2.06 3.29 5.08 4.48 2.51.99 3.02.79 3.56.74.54-.05 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.12-.27-.2-.57-.35s-1.76-.87-2.03-.97c-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.62-.92-2.21Z"
          fill="currentColor"
        />
      </svg>
      <span className="hidden text-[12px] font-bold tracking-[0.06em] uppercase sm:inline">
        {t(WHATSAPP_FAB_COPY.label)}
      </span>
    </a>
  );
}
