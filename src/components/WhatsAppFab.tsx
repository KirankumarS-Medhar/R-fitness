import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_FAB_COPY } from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

export function WhatsAppFab() {
  const { t } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(t(WHATSAPP_FAB_COPY.message))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(WHATSAPP_FAB_COPY.aria)}
      className="no-print fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 border border-[#F5C518] bg-[#08080A] px-3.5 py-2.5 text-[12px] font-bold tracking-[0.06em] uppercase text-[#F5C518] shadow-lg shadow-black/60 transition-colors hover:bg-[#F5C518] hover:text-[#08080A] sm:right-6 sm:bottom-6 sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden sm:inline">{t(WHATSAPP_FAB_COPY.label)}</span>
    </a>
  );
}
