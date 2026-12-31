import { useCallback, useEffect, useState } from 'react';
import { AboutModal } from './components/AboutModal';
import { AboutSection, LadiesSafeZoneStrip } from './components/AboutSection';
import { BmiCalculator } from './components/BmiCalculator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JoinSlipModal } from './components/JoinSlipModal';
import { MembershipSection } from './components/MembershipSection';
import { OwnerDashboard } from './components/OwnerDashboard';
import {
  ProgramModal,
  type ProgramModalState,
} from './components/ProgramModal';
import { ProgramsSection } from './components/ProgramsSection';
import { SplashScreen, shouldShowSplash } from './components/SplashScreen';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrainerModal } from './components/TrainerModal';
import { TrainersSection } from './components/TrainersSection';
import { TransformationsSection } from './components/TransformationsSection';
import { WhatsAppFab } from './components/WhatsAppFab';
import type { PlanId, ProgramId, TrainerId } from './config/siteData';
import { getGymStatusIST, type GymStatus } from './utils/gymHours';

const SECTION_IDS = [
  'home',
  'about',
  'programs',
  'trainers',
  'membership',
  'contact',
] as const;

function readCurrentRoute(): 'site' | 'owner' {
  if (typeof window === 'undefined') return 'site';
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  return cleanPath === '/owner' ? 'owner' : 'site';
}

export function App() {
  const [route, setRoute] = useState<'site' | 'owner'>(() =>
    readCurrentRoute(),
  );
  const [status, setStatus] = useState<GymStatus>(() => getGymStatusIST());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [splashActive, setSplashActive] = useState(() => shouldShowSplash());
  const [selectedTrainerId, setSelectedTrainerId] = useState<TrainerId | null>(
    null,
  );
  const [programModal, setProgramModal] = useState<ProgramModalState>({
    open: false,
  });
  const [slipModal, setSlipModal] = useState<{
    open: boolean;
    planId: PlanId;
  }>({ open: false, planId: 'standard' });

  // Sync lightweight client-side routing (`/` and `/owner`)
  useEffect(() => {
    const onPopState = () => {
      setRoute(readCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextPath: '/' | '/owner', hash?: string) => {
    const target = hash ? `${nextPath}${hash}` : nextPath;
    if (window.location.pathname + window.location.hash !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(nextPath === '/owner' ? 'owner' : 'site');

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({
          behavior: 'smooth',
        });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Refresh IST Open/Closed status every 60 seconds
  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getGymStatusIST());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  // Scrollspy for active gold header underline (main website only)
  useEffect(() => {
    if (route !== 'site') return;
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  const handleSelectProgram = (id: ProgramId) => {
    setProgramModal({ open: true, mode: 'detail', programId: id });
  };

  const handleOpenAllPrograms = () => {
    setProgramModal({ open: true, mode: 'all' });
  };

  const handleSelectPlan = (id: PlanId) => {
    setSlipModal({ open: true, planId: id });
  };

  const anyModalOpen =
    aboutModalOpen ||
    programModal.open ||
    selectedTrainerId !== null ||
    slipModal.open;

  if (route === 'owner') {
    return (
      <OwnerDashboard
        onBackToSite={() => navigateTo('/')}
        onGoMembership={() => navigateTo('/', '#membership')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#08080A] text-white print:min-h-0 print:bg-white">
      <div id="app-shell">
        <Header
          activeSection={activeSection}
          status={status}
          onSelectProgram={handleSelectProgram}
          onOpenAllPrograms={handleOpenAllPrograms}
          onMobileMenuChange={setMobileMenuOpen}
        />

        <main>
          {/* Steps 1 & 2: Hero + About + Programs + Ladies Safe Zone */}
          <Hero
            status={status}
            pauseAutoSlide={anyModalOpen || mobileMenuOpen || splashActive}
          />

          <section
            aria-label="About and Fitness Programs"
            className="border-y border-[#262629] bg-[#0D0D0F]"
          >
            <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
              <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[54fr_46fr] lg:items-stretch lg:gap-7">
                <div>
                  <AboutSection onKnowMore={() => setAboutModalOpen(true)} />
                </div>

                <div className="border-t border-[#262629] pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                  <ProgramsSection
                    onSelectProgram={handleSelectProgram}
                    onViewAll={handleOpenAllPrograms}
                  />
                </div>
              </div>

              <div className="mt-8 lg:mt-10">
                <LadiesSafeZoneStrip />
              </div>
            </div>
          </section>

          {/* Step 3: Expert Trainers + Before/After Transformations */}
          <TrainersSection onSelectTrainer={setSelectedTrainerId} />
          <TransformationsSection />

          {/* Step 4: Membership Plans + Free BMI Calculator */}
          <MembershipSection onSelectPlan={handleSelectPlan} />
          <BmiCalculator onOpenProgram={handleSelectProgram} />

          {/* Step 5: Testimonials + Contact & Location Map */}
          <TestimonialsSection />
          <ContactSection status={status} />
        </main>

        <Footer onOpenOwner={() => navigateTo('/owner')} />
        <WhatsAppFab hidden={anyModalOpen || splashActive} />
      </div>

      {/* Branded 2-second Intro Splash Screen (once per tab session, never on /owner or print) */}
      <SplashScreen onActiveChange={setSplashActive} />

      {/* Modals (outside #app-shell so printable Paper Slip renders cleanly alone) */}
      <AboutModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />
      <ProgramModal
        state={programModal}
        onClose={() => setProgramModal({ open: false })}
        onSelectProgram={handleSelectProgram}
        onShowAll={handleOpenAllPrograms}
      />
      <TrainerModal
        trainerId={selectedTrainerId}
        onClose={() => setSelectedTrainerId(null)}
      />
      <JoinSlipModal
        open={slipModal.open}
        initialPlanId={slipModal.planId}
        onClose={() => setSlipModal((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
