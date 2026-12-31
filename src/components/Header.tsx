import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { SITE_ASSETS } from '../config/siteAssets';
import {
  GYM_INFO,
  NAV_COPY,
  PROGRAMS_DATA,
  type ProgramId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import type { GymStatus } from '../utils/gymHours';

interface HeaderProps {
  activeSection: string;
  status: GymStatus;
  onSelectProgram: (id: ProgramId) => void;
  onOpenAllPrograms: () => void;
  onMobileMenuChange?: (open: boolean) => void;
}

function BrandLogo() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <span className="inline-flex shrink-0 items-center gap-2 sm:gap-2.5 select-none">
      {!logoFailed && (
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-0.5 ring-1 ring-[#F5C518]/35 sm:h-10 sm:w-10">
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
          className="text-[26px] leading-none font-extrabold italic tracking-tight text-[#F5C518] sm:text-[28px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          R
        </span>
        <span
          className="text-[22px] leading-none font-extrabold italic tracking-wider text-white sm:text-[24px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          FITNESS
        </span>
      </span>
    </span>
  );
}

export function Header({
  activeSection,
  status,
  onSelectProgram,
  onOpenAllPrograms,
  onMobileMenuChange,
}: HeaderProps) {
  const { lang, setLang, toggleLang, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProgramsOpen, setMobileProgramsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  // Notify parent when mobile drawer opens/closes (pauses Hero auto-slide)
  useEffect(() => {
    onMobileMenuChange?.(mobileOpen);
  }, [mobileOpen, onMobileMenuChange]);

  // Mobile drawer scroll lock, Escape dismiss, and focus handling
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const triggerEl = menuButtonRef.current;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      triggerEl?.focus();
    };
  }, [mobileOpen]);

  const navLinks = [
    { id: 'home', href: '#home', label: t(NAV_COPY.home) },
    { id: 'about', href: '#about', label: t(NAV_COPY.about) },
    // Programs dropdown rendered separately
    { id: 'trainers', href: '#trainers', label: t(NAV_COPY.trainers) },
    { id: 'membership', href: '#membership', label: t(NAV_COPY.membership) },
    { id: 'contact', href: '#contact', label: t(NAV_COPY.contact) },
  ];

  const handleDesktopProgramPick = (id: ProgramId) => {
    setDropdownOpen(false);
    onSelectProgram(id);
  };

  const handleMobileProgramPick = (id: ProgramId) => {
    setMobileOpen(false);
    setMobileProgramsOpen(false);
    onSelectProgram(id);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[72px] w-full border-b transition-colors duration-200 ${
          scrolled
            ? 'bg-[#08080A]/96 border-[#262629] backdrop-blur-sm'
            : 'bg-[#08080A]/90 border-[#262629]/70 backdrop-blur-xs'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            aria-label="R FITNESS Home"
            className="flex shrink-0 items-center gap-2 focus-visible:outline-[#F5C518]"
          >
            <BrandLogo />
          </a>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.slice(0, 2).map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  } ${lang === 'kn' ? 'normal-case tracking-normal text-[14px]' : ''}`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#F5C518] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}

            {/* Programs Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((v) => !v)}
                className={`relative inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  activeSection === 'programs' || dropdownOpen
                    ? 'text-white'
                    : 'text-[#A1A1AA] hover:text-white'
                } ${lang === 'kn' ? 'normal-case tracking-normal text-[14px]' : ''}`}
              >
                {t(NAV_COPY.programs)}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#F5C518] transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#F5C518] transition-transform duration-200 origin-left ${
                    activeSection === 'programs' ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  aria-label={t(NAV_COPY.programs)}
                  className="absolute top-full left-0 mt-3 w-64 border border-[#262629] bg-[#0D0D0F] p-1.5 shadow-2xl shadow-black/70"
                >
                  {PROGRAMS_DATA.map((program) => (
                    <button
                      key={program.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleDesktopProgramPick(program.id)}
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-[13px] text-[#E4E4E7] transition-colors hover:bg-[#141416] hover:text-[#F5C518] cursor-pointer"
                    >
                      <span className="font-medium">{t(program.title)}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                    </button>
                  ))}
                  <div className="mt-1 border-t border-[#262629] pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenAllPrograms();
                      }}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-[12px] font-semibold tracking-[0.06em] uppercase text-[#F5C518] transition-colors hover:bg-[#141416] cursor-pointer"
                    >
                      <span>{t(NAV_COPY.allPrograms)}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-2 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A1A1AA] hover:text-white'
                  } ${lang === 'kn' ? 'normal-case tracking-normal text-[14px]' : ''}`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] bg-[#F5C518] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center border border-[#262629] bg-[#141416] p-0.5 text-[12px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('kn')}
                aria-pressed={lang === 'kn'}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  lang === 'kn'
                    ? 'bg-[#F5C518] text-[#08080A]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#F5C518] text-[#08080A]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#membership"
              className="inline-flex items-center gap-2 bg-[#F5C518] px-5 py-2.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308]"
            >
              <span>{t(NAV_COPY.joinNow)}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t(NAV_COPY.switchLangAria)}
              className="inline-flex h-9 items-center border border-[#262629] bg-[#141416] px-3 text-[12px] font-semibold text-white transition-colors hover:border-[#F5C518] cursor-pointer"
            >
              <span className={lang === 'en' ? 'text-[#F5C518]' : 'text-[#A1A1AA]'}>
                EN
              </span>
              <span className="mx-1.5 text-[#52525B]">/</span>
              <span className={lang === 'kn' ? 'text-[#F5C518]' : 'text-[#A1A1AA]'}>
                ಕ
              </span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={t(NAV_COPY.menuOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#262629] bg-[#141416] text-white transition-colors hover:border-[#F5C518] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-xs transition-opacity duration-200 lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Slide-Out Drawer */}
      <aside
        id="mobile-nav-drawer"
        ref={mobileDrawerRef}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`fixed top-0 right-0 z-50 flex h-full w-[min(320px,88vw)] flex-col border-l border-[#262629] bg-[#0D0D0F] transition-transform duration-250 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#262629] px-5">
          <BrandLogo />
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={t(NAV_COPY.menuClose)}
            onClick={() => setMobileOpen(false)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#262629] bg-[#141416] text-white hover:border-[#F5C518] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Live IST Status Pill inside drawer */}
        <div className="border-b border-[#262629] px-5 py-3.5">
          <div className="inline-flex items-center gap-2 text-[12px] font-medium">
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-[#F5C518]' : 'bg-[#71717A]'
              }`}
              aria-hidden="true"
            />
            <span className={status.isOpen ? 'text-[#F5C518] font-semibold' : 'text-[#A1A1AA] font-semibold'}>
              {lang === 'en' ? status.statusEn : status.statusKn}
            </span>
            <span className="text-[#52525B]">·</span>
            <span className="text-[#D4D4D8]">
              {lang === 'en' ? status.detailEn : status.detailKn}
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex flex-col divide-y divide-[#262629]/70">
            <a
              href="#home"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 text-[15px] font-semibold ${
                activeSection === 'home' ? 'text-[#F5C518]' : 'text-white'
              }`}
            >
              {t(NAV_COPY.home)}
            </a>

            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 text-[15px] font-semibold ${
                activeSection === 'about' ? 'text-[#F5C518]' : 'text-white'
              }`}
            >
              {t(NAV_COPY.about)}
            </a>

            {/* Programs Accordion */}
            <div className="py-1">
              <button
                type="button"
                aria-expanded={mobileProgramsOpen}
                onClick={() => setMobileProgramsOpen((v) => !v)}
                className={`flex w-full items-center justify-between py-2.5 text-[15px] font-semibold cursor-pointer ${
                  activeSection === 'programs' ? 'text-[#F5C518]' : 'text-white'
                }`}
              >
                <span>{t(NAV_COPY.programs)}</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#F5C518] transition-transform duration-200 ${
                    mobileProgramsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileProgramsOpen && (
                <div className="mb-2 flex flex-col gap-1 border-l border-[#F5C518]/40 pl-3.5">
                  {PROGRAMS_DATA.map((program) => (
                    <button
                      key={program.id}
                      type="button"
                      onClick={() => handleMobileProgramPick(program.id)}
                      className="py-2 text-left text-[14px] text-[#D4D4D8] hover:text-[#F5C518] cursor-pointer"
                    >
                      {t(program.title)}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAllPrograms();
                    }}
                    className="py-2 text-left text-[13px] font-semibold text-[#F5C518] cursor-pointer"
                  >
                    {t(NAV_COPY.allPrograms)} →
                  </button>
                </div>
              )}
            </div>

            <a
              href="#trainers"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 text-[15px] font-semibold ${
                activeSection === 'trainers' ? 'text-[#F5C518]' : 'text-white'
              }`}
            >
              {t(NAV_COPY.trainers)}
            </a>

            <a
              href="#membership"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 text-[15px] font-semibold ${
                activeSection === 'membership' ? 'text-[#F5C518]' : 'text-white'
              }`}
            >
              {t(NAV_COPY.membership)}
            </a>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className={`py-3.5 text-[15px] font-semibold ${
                activeSection === 'contact' ? 'text-[#F5C518]' : 'text-white'
              }`}
            >
              {t(NAV_COPY.contact)}
            </a>
          </div>
        </nav>

        {/* Drawer Footer */}
        <div className="shrink-0 border-t border-[#262629] bg-[#08080A] p-5">
          <a
            href="#membership"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center gap-2 bg-[#F5C518] px-5 py-3.5 text-[13px] font-bold tracking-[0.06em] uppercase text-[#08080A] hover:bg-[#EAB308]"
          >
            <span>{t(NAV_COPY.joinNow)}</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <div className="mt-4 space-y-2.5 text-[12px] text-[#A1A1AA]">
            <a
              href={GYM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 hover:text-white"
            >
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C518]" />
              <span>{t(GYM_INFO.address)}</span>
            </a>
            <a
              href={GYM_INFO.phoneHref}
              className="flex items-center gap-2 font-medium text-white hover:text-[#F5C518]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#F5C518]" />
              <span>{GYM_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
