import { useState } from 'react';
import { Clock, LayoutDashboard, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_ASSETS } from '../config/siteAssets';
import {
  buildWhatsAppUrl,
  FOOTER_COPY,
  GYM_INFO,
  NAV_COPY,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenOwner: () => void;
}

function FooterLogo() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 select-none">
      {!logoFailed && (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-0.5 ring-1 ring-[#F5C518]/35">
          <img
            src={SITE_ASSETS.gymLogo}
            alt="R FITNESS Emblem"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain"
          />
        </span>
      )}
      <span className="inline-flex items-baseline gap-1 whitespace-nowrap">
        <span
          className="text-[28px] leading-none font-extrabold italic tracking-tight text-[#F5C518]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          R
        </span>
        <span
          className="text-[24px] leading-none font-extrabold italic tracking-wider text-white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          FITNESS
        </span>
      </span>
    </span>
  );
}

export function Footer({ onOpenOwner }: FooterProps) {
  const { lang, t } = useLanguage();

  const quickLinks = [
    { href: '#home', label: t(NAV_COPY.home) },
    { href: '#about', label: t(NAV_COPY.about) },
    { href: '#programs', label: t(NAV_COPY.programs) },
    { href: '#trainers', label: t(NAV_COPY.trainers) },
    { href: '#membership', label: t(NAV_COPY.membership) },
    { href: '#bmi-calculator', label: t(FOOTER_COPY.bmiLink) },
    { href: '#contact', label: t(NAV_COPY.contact) },
  ];

  return (
    <footer className="border-t border-[#262629] bg-[#08080A] pb-20 sm:pb-0">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="R FITNESS Home" className="inline-flex items-center">
              <FooterLogo />
            </a>
            <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-[#A1A1AA]">
              {t(FOOTER_COPY.tagline)}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#F5C518]">
              {t(FOOTER_COPY.quickLinksTitle)}
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] md:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#D4D4D8] transition-colors hover:text-[#F5C518]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[11.5px] font-bold tracking-[0.14em] uppercase text-[#F5C518]">
              {t(FOOTER_COPY.hoursTitle)}
            </h3>
            <ul className="mt-3.5 space-y-3 text-[13px] text-[#D4D4D8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                <a
                  href={GYM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {t(GYM_INFO.address)}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                <span>{t(GYM_INFO.timings)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5C518]" />
                <a
                  href={GYM_INFO.phoneHref}
                  className="font-semibold text-white hover:text-[#F5C518]"
                >
                  {GYM_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5C518]" />
                <a
                  href={buildWhatsAppUrl(
                    lang === 'kn'
                      ? 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ!'
                      : 'Hello R FITNESS Harihar!',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5C518]"
                >
                  WhatsApp · {GYM_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Discreet Owner Demo View Link */}
        <div className="mt-10 flex flex-col gap-3 border-t border-[#262629] pt-6 text-[12px] text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
          <p>{t(FOOTER_COPY.copyright)}</p>

          <button
            type="button"
            onClick={onOpenOwner}
            className="inline-flex w-fit items-center gap-1.5 text-[12px] font-medium text-[#71717A] transition-colors hover:text-[#F5C518] cursor-pointer"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>{t(FOOTER_COPY.ownerDemoLink)}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
