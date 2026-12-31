export type Language = 'en' | 'kn';

export type ProgramId =
  | 'strength'
  | 'personal'
  | 'weight-loss'
  | 'muscle'
  | 'cardio';

export type PlanId = 'basic' | 'standard' | 'pt';

export interface MembershipPlan {
  id: PlanId;
  name: LocalizedText;
  price: string;
  priceNumber: number;
  period: LocalizedText;
  tagline: LocalizedText;
  badge?: LocalizedText;
  highlighted?: boolean;
  features: {
    en: string[];
    kn: string[];
  };
  deskNote: LocalizedText;
  cta: LocalizedText;
}

export interface LocalizedText {
  en: string;
  kn: string;
}

export interface ProgramItem {
  id: ProgramId;
  title: LocalizedText;
  shortTag: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  focusPoints: {
    en: string[];
    kn: string[];
  };
  shifts: LocalizedText;
  coachTag: LocalizedText;
  image: string;
  whatsappMsg: LocalizedText;
}

export interface HeroSlide {
  id: '01' | '02' | '03';
  tabLabel: LocalizedText;
  headlineTop: LocalizedText;
  headlineAccent: LocalizedText;
  subtext: LocalizedText;
  desktopImage: string;
  mobileImage: string;
  desktopObjectPosition: string;
  mobileObjectPosition: string;
  mobileAspect: string;
  primaryCta: LocalizedText;
  primaryHref: string;
  secondaryCta: LocalizedText;
  secondaryHref: string;
}

export type TrainerId = 'head' | 'personal' | 'ladies';

export interface TrainerItem {
  id: TrainerId;
  name: LocalizedText;
  role: LocalizedText;
  badge: LocalizedText;
  specialties: {
    en: string[];
    kn: string[];
  };
  shifts: LocalizedText;
  bio: LocalizedText;
  approachPoints: {
    en: string[];
    kn: string[];
  };
  image: string;
  objectPosition: string;
  whatsappMsg: LocalizedText;
}

export interface TransformationStory {
  id: '01' | '02';
  goalBadge: LocalizedText;
  duration: LocalizedText;
  title: LocalizedText;
  focusPoints: {
    en: string[];
    kn: string[];
  };
  quote: LocalizedText;
  caption: LocalizedText;
  beforeImage: string;
  afterImage: string;
  beforePosition: string;
  afterPosition: string;
  whatsappMsg: LocalizedText;
}

import {
  HERO_SLIDE_ASSETS,
  PROGRAM_IMAGES,
  SITE_ASSETS,
  TRAINER_OBJECT_POSITION,
  TRANSFORM_OBJECT_POSITION,
} from './siteAssets';

/**
 * VERIFIED CLIENT FACTS — R FITNESS, Harihar
 * Do NOT fabricate member totals, trainer headcounts, or pricing.
 */
export const GYM_INFO = {
  brandName: 'R FITNESS',
  city: 'Harihar',
  cityKn: 'ಹರಿಹರ',
  address: {
    en: 'PB Rd, Opp. SBI Bank, Harihar, Karnataka 577601',
    kn: 'ಪಿ.ಬಿ. ರಸ್ತೆ, ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು, ಹರಿಹರ, ಕರ್ನಾಟಕ 577601',
  },
  phoneDisplay: '+91 81238 06418',
  phoneHref: 'tel:+918123806418',
  whatsappNumber: '918123806418',
  whatsappBaseUrl: 'https://wa.me/918123806418',
  googleRating: '4.9',
  reviewCount: '900',
  mapsUrl: 'https://share.google/cshbq4B4BkAnWSqoj',
  timings: {
    en: 'Mon–Sat: 5:00 AM – 12:00 PM & 5:00 PM – 10:00 PM · Sun Closed',
    kn: 'ಸೋಮ–ಶನಿ: ಬೆ. 5:00 – ಮ. 12:00 & ಸಂ. 5:00 – ರಾ. 10:00 · ಭಾನುವಾರ ರಜೆ',
  },
  morningShift: {
    en: '5:00 AM – 12:00 PM',
    kn: 'ಬೆ. 5:00 – ಮ. 12:00',
  },
  eveningShift: {
    en: '5:00 PM – 10:00 PM',
    kn: 'ಸಂ. 5:00 – ರಾ. 10:00',
  },
  sundayStatus: {
    en: 'Closed',
    kn: 'ರಜೆ',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${GYM_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_COPY = {
  home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
  about: { en: 'About', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
  programs: { en: 'Programs', kn: 'ತರಬೇತಿಗಳು' },
  trainers: { en: 'Trainers', kn: 'ತರಬೇತುದಾರರು' },
  membership: { en: 'Membership', kn: 'ಸದಸ್ಯತ್ವ' },
  contact: { en: 'Contact', kn: 'ಸಂಪರ್ಕಿಸಿ' },
  joinNow: { en: 'JOIN NOW', kn: 'ಈಗಲೇ ಸೇರಿ' },
  allPrograms: { en: 'View All Programs', kn: 'ಎಲ್ಲಾ ತರಬೇತಿಗಳು ನೋಡಿ' },
  menuOpen: { en: 'Open navigation menu', kn: 'ಮೆನು ತೆರೆಯಿರಿ' },
  menuClose: { en: 'Close navigation menu', kn: 'ಮೆನು ಮುಚ್ಚಿ' },
  switchLangAria: {
    en: 'Switch language to Kannada',
    kn: 'ಭಾಷೆಯನ್ನು ಇಂಗ್ಲಿಷ್‌ಗೆ ಬದಲಾಯಿಸಿ',
  },
} as const;

export const HERO_COPY = {
  // Confirm final wording with gym owner before live launch; can switch to "#1 Gym" / "ನಂ. 1 ಜಿಮ್" if verified/preferred.
  topRatedBadge: {
    en: '#1 RATED IN HARIHAR',
    kn: 'ಹರಿಹರದ ನಂ. 1 ರೇಟೆಡ್ ಜಿಮ್',
  },
  trustBadge: {
    en: '4.9★ · 900 Reviews · Harihar',
    kn: '4.9★ · 900 ವಿಮರ್ಶೆಗಳು · ಹರಿಹರ',
  },
  trustBadgeAria: {
    en: 'View R FITNESS Harihar reviews on Google Maps',
    kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ ವಿಮರ್ಶೆಗಳನ್ನು ನೋಡಿ',
  },
  verticalTaglineTop: {
    en: 'TRAIN HARDER',
    kn: 'ಶ್ರಮಿಸಿ ತರಬೇತಿ',
  },
  verticalTaglineBottom: {
    en: 'LIVE BETTER',
    kn: 'ಉತ್ತಮ ಜೀವನ',
  },
  slides: [
    {
      id: '01',
      tabLabel: { en: 'Strength', kn: 'ಶಕ್ತಿ' },
      headlineTop: { en: 'BUILD YOUR', kn: 'ನಿಮ್ಮ ಬಲಿಷ್ಠ' },
      headlineAccent: { en: 'STRONGER SELF.', kn: 'ದೇಹವನ್ನು ರೂಪಿಸಿ.' },
      subtext: {
        en: 'Strength. Discipline. Transformation.',
        kn: 'ಶಕ್ತಿ. ಶಿಸ್ತು. ಪರಿವರ್ತನೆ.',
      },
      ...HERO_SLIDE_ASSETS['01'],
      primaryCta: { en: 'START YOUR JOURNEY', kn: 'ನಿಮ್ಮ ಪಯಣ ಆರಂಭಿಸಿ' },
      primaryHref: '#membership',
      secondaryCta: { en: 'EXPLORE PROGRAMS', kn: 'ತರಬೇತಿಗಳನ್ನು ನೋಡಿ' },
      secondaryHref: '#programs',
    },
    {
      id: '02',
      tabLabel: { en: 'Women Safe Zone', kn: 'ಮಹಿಳೆಯರ ವಿಭಾಗ' },
      headlineTop: { en: 'SEPARATE SAFE ZONE', kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ' },
      headlineAccent: { en: 'FOR WOMEN.', kn: 'ಸುರಕ್ಷಿತ ವಿಭಾಗ.' },
      subtext: {
        en: 'Dedicated workout floor with comfort, privacy, and coach guidance.',
        kn: 'ಆರಾಮ, ಖಾಸಗಿತನ ಮತ್ತು ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಪ್ರತ್ಯೇಕ ವ್ಯಾಯಾಮ ಸ್ಥಳ.',
      },
      ...HERO_SLIDE_ASSETS['02'],
      primaryCta: { en: 'ENQUIRE ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ' },
      primaryHref: buildWhatsAppUrl(
        'Hello R FITNESS Harihar! I would like details about the Separate Safe Workout Area for Women and timings.',
      ),
      secondaryCta: { en: 'EXPLORE PROGRAMS', kn: 'ತರಬೇತಿಗಳನ್ನು ನೋಡಿ' },
      secondaryHref: '#programs',
    },
    {
      id: '03',
      tabLabel: { en: '4.9★ Rated', kn: '4.9★ ರೇಟಿಂಗ್' },
      headlineTop: { en: '4.9★ RATED IN', kn: 'ಹರಿಹರದಲ್ಲಿ 4.9★' },
      headlineAccent: { en: 'HARIHAR.', kn: 'ರೇಟಿಂಗ್ ಪಡೆದ ಜಿಮ್.' },
      subtext: {
        en: 'Harihar’s #1 rated gym across 900 Google Reviews · PB Rd, Opp. SBI Bank.',
        kn: '900 ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳೊಂದಿಗೆ ಹರಿಹರದ ನಂ. 1 ರೇಟೆಡ್ ಜಿಮ್ · ಪಿ.ಬಿ. ರಸ್ತೆ, ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು.',
      },
      ...HERO_SLIDE_ASSETS['03'],
      primaryCta: { en: 'START YOUR JOURNEY', kn: 'ನಿಮ್ಮ ಪಯಣ ಆರಂಭಿಸಿ' },
      primaryHref: '#membership',
      secondaryCta: { en: 'ABOUT R FITNESS', kn: 'ನಮ್ಮ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ' },
      secondaryHref: '#about',
    },
  ] as readonly HeroSlide[],
} as const;

export const ABOUT_COPY = {
  eyebrow: {
    en: 'ABOUT R FITNESS · #1 RATED (4.9★)',
    kn: 'ಆರ್ ಫಿಟ್‌ನೆಸ್ · ಹರಿಹರದ ನಂ. 1 ರೇಟೆಡ್ (4.9★)',
  },
  headlineTop: { en: 'MORE THAN A', kn: 'ಇದು ಕೇವಲ' },
  headlineAccent: { en: 'FITNESS CLUB.', kn: 'ಜಿಮ್ ಮಾತ್ರವಲ್ಲ.' },
  intro: {
    en: 'Rated 4.9★ across 900 Google Reviews on PB Rd, Opp. SBI Bank in Harihar, R FITNESS pairs spotless strength and cardio equipment with hands-on personal trainer guidance across dual morning and evening shifts — including a separate, safe workout area dedicated to women.',
    kn: 'ಹರಿಹರದ ಪಿ.ಬಿ. ರಸ್ತೆ, ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು 900 ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳಲ್ಲಿ 4.9★ ರೇಟಿಂಗ್ ಪಡೆದಿರುವ ಆರ್ ಫಿಟ್‌ನೆಸ್‌ನಲ್ಲಿ ಉತ್ತಮ ಉಪಕರಣಗಳು, ವೈಯಕ್ತಿಕ ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ ಹಾಗೂ ಬೆಳಗ್ಗೆ–ಸಂಜೆ ಎರಡು ಶಿಫ್ಟ್‌ಗಳಿವೆ. ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಹಾಗೂ ಸುರಕ್ಷಿತ ವ್ಯಾಯಾಮ ವಿಭಾಗವಿದೆ.',
  },
  knowMore: { en: 'KNOW MORE', kn: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ' },
  stats: [
    {
      id: 'rating',
      value: '4.9★',
      label: { en: 'Google Rating', kn: 'ಗೂಗಲ್ ರೇಟಿಂಗ್' },
    },
    {
      id: 'reviews',
      value: '900',
      label: { en: 'Member Reviews', kn: 'ಸದಸ್ಯರ ವಿಮರ್ಶೆಗಳು' },
    },
    {
      id: 'ladies',
      value: { en: 'Safe Zone', kn: 'ಸುರಕ್ಷಿತ' },
      label: { en: 'Separate Ladies Area', kn: 'ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ವಿಭಾಗ' },
    },
  ],
  pillars: [
    {
      id: 'mission',
      title: { en: 'Our Mission', kn: 'ನಮ್ಮ ಧ್ಯೇಯ' },
      text: {
        en: 'Deliver focused strength training, clean well-maintained equipment, and consistent floor guidance for every body in Harihar.',
        kn: 'ಹರಿಹರದ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಶಿಸ್ತುಬದ್ಧ ಶಕ್ತಿ ತರಬೇತಿ, ಸ್ವಚ್ಛ ಉಪಕರಣಗಳು ಮತ್ತು ನಿರಂತರ ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ ನೀಡುವುದು.',
      },
    },
    {
      id: 'vision',
      title: { en: 'Our Vision', kn: 'ನಮ್ಮ ದೃಷ್ಟಿ' },
      text: {
        en: 'Be Harihar’s most trusted fitness destination where beginners, regulars, and women train with confidence every day.',
        kn: 'ಹೊಸಬರು, ನಿಯಮಿತ ಸದಸ್ಯರು ಮತ್ತು ಮಹಿಳೆಯರು ಪ್ರತಿದಿನ ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ವ್ಯಾಯಾಮ ಮಾಡುವ ಹರಿಹರದ ವಿಶ್ವಾಸಾರ್ಹ ಫಿಟ್‌ನೆಸ್ ಕೇಂದ್ರವಾಗುವುದು.',
      },
    },
    {
      id: 'values',
      title: { en: 'Our Values', kn: 'ನಮ್ಮ ಮೌಲ್ಯಗಳು' },
      text: {
        en: 'Discipline, hygiene, safety, and honest coaching — no shortcuts, just steady daily progress.',
        kn: 'ಶಿಸ್ತು, ಸ್ವಚ್ಛತೆ, ಸುರಕ್ಷತೆ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ ಮಾರ್ಗದರ್ಶನ — ಪ್ರತಿದಿನದ ಸ್ಥಿರ ಪ್ರಗತಿಗೆ ಒತ್ತು.',
      },
    },
  ],
  ladiesSpotlight: {
    badge: { en: 'WOMEN-FIRST SPACE', kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ' },
    title: {
      en: 'Separate Safe Workout Area for Women',
      kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವ್ಯಾಯಾಮ ವಿಭಾಗ',
    },
    body: {
      en: 'Train comfortably in a dedicated, respectful environment with clean equipment and trainer support across both shifts.',
      kn: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಎರಡೂ ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಸ್ವಚ್ಛ ಉಪಕರಣಗಳು ಮತ್ತು ತರಬೇತುದಾರರ ಬೆಂಬಲದೊಂದಿಗೆ ಆರಾಮದಾಯಕ, ಸುರಕ್ಷಿತ ಪರಿಸರದಲ್ಲಿ ವ್ಯಾಯಾಮ ಮಾಡಿ.',
    },
    cta: { en: 'ENQUIRE NOW', kn: 'ಈಗಲೇ ವಿಚಾರಿಸಿ' },
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about the Separate Safe Workout Area for Women.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವ್ಯಾಯಾಮ ವಿಭಾಗದ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
  modal: {
    eyebrow: { en: 'ABOUT R FITNESS · HARIHAR', kn: 'ಆರ್ ಫಿಟ್‌ನೆಸ್ · ಹರಿಹರ' },
    title: { en: 'Built for Discipline & Real Progress', kn: 'ಶಿಸ್ತು ಮತ್ತು ನೈಜ ಪ್ರಗತಿಗಾಗಿ ರೂಪುಗೊಂಡ ಜಿಮ್' },
    timingsTitle: { en: 'Dual Daily Shifts', kn: 'ದಿನನಿತ್ಯದ ಎರಡು ಶಿಫ್ಟ್‌ಗಳು' },
    morningLabel: { en: 'Morning Shift', kn: 'ಬೆಳಗಿನ ಶಿಫ್ಟ್' },
    eveningLabel: { en: 'Evening Shift', kn: 'ಸಂಜೆಯ ಶಿಫ್ಟ್' },
    sundayLabel: { en: 'Sunday', kn: 'ಭಾನುವಾರ' },
    mapsCta: { en: 'OPEN IN GOOGLE MAPS', kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' },
    closeAria: { en: 'Close about modal', kn: 'ಮಾಹಿತಿ ವಿಂಡೋ ಮುಚ್ಚಿ' },
  },
} as const;

export const PROGRAMS_COPY = {
  eyebrow: { en: 'TRAINING TRACKS', kn: 'ತರಬೇತಿ ವಿಭಾಗಗಳು' },
  title: { en: 'FITNESS PROGRAMS', kn: 'ಫಿಟ್‌ನೆಸ್ ತರಬೇತಿಗಳು' },
  viewAll: { en: 'VIEW ALL', kn: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ' },
  modal: {
    allTitle: { en: 'All Fitness Programs', kn: 'ಎಲ್ಲಾ ಫಿಟ್‌ನೆಸ್ ತರಬೇತಿಗಳು' },
    allSubtitle: {
      en: 'Select any program to inspect training focus, shift timings, and WhatsApp enquiry details.',
      kn: 'ತರಬೇತಿಯ ವಿವರ, ಶಿಫ್ಟ್ ಸಮಯ ಮತ್ತು ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆಗಾಗಿ ಯಾವುದೇ ತರಬೇತಿಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
    },
    focusHeading: { en: 'What You Focus On', kn: 'ತರಬೇತಿಯ ಪ್ರಮುಖ ಅಂಶಗಳು' },
    shiftsLabel: { en: 'Shift Availability', kn: 'ಲಭ್ಯವಿರುವ ಶಿಫ್ಟ್‌ಗಳು' },
    enquireCta: { en: 'ENQUIRE ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ' },
    membershipCta: { en: 'VIEW MEMBERSHIP PLANS', kn: 'ಸದಸ್ಯತ್ವ ಯೋಜನೆಗಳು ನೋಡಿ' },
    backToList: { en: 'All Programs', kn: 'ಎಲ್ಲಾ ತರಬೇತಿಗಳು' },
    closeAria: { en: 'Close program modal', kn: 'ತರಬೇತಿ ವಿಂಡೋ ಮುಚ್ಚಿ' },
  },
} as const;

export const PROGRAMS_DATA: readonly ProgramItem[] = [
  {
    id: 'strength',
    title: { en: 'Strength Training', kn: 'ಶಕ್ತಿ ತರಬೇತಿ' },
    shortTag: { en: 'Power & Form', kn: 'ಬಲ ಮತ್ತು ತಂತ್ರ' },
    summary: {
      en: 'Structured free weights and compound lifts.',
      kn: 'ಉತ್ತಮ ತಂತ್ರದೊಂದಿಗೆ ವೇಟ್ ಲಿಫ್ಟಿಂಗ್ ಅಭ್ಯಾಸ.',
    },
    description: {
      en: 'Build real, functional strength using well-maintained barbells, dumbbells, benches, and resistance machines under attentive floor supervision.',
      kn: 'ಉತ್ತಮವಾಗಿ ನಿರ್ವಹಿಸಲಾದ ಬಾರ್‌ಬೆಲ್, ಡಂಬ್‌ಬೆಲ್ ಮತ್ತು ರೆಸಿಸ್ಟೆನ್ಸ್ ಯಂತ್ರಗಳೊಂದಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ದೇಹದ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ.',
    },
    focusPoints: {
      en: [
        'Progressive overload with safe barbell & dumbbell form',
        'Compound movement coaching for full-body stability',
        'Core bracing and posture correction every session',
        'Beginner-to-advanced rep and weight progression',
      ],
      kn: [
        'ಸುರಕ್ಷಿತ ಬಾರ್‌ಬೆಲ್ ಮತ್ತು ಡಂಬ್‌ಬೆಲ್ ತಂತ್ರದೊಂದಿಗೆ ಹಂತ ಹಂತದ ತೂಕ ಏರಿಕೆ',
        'ಪೂರ್ಣ ದೇಹದ ಸ್ಥಿರತೆಗಾಗಿ ಸಂಯುಕ್ತ ವ್ಯಾಯಾಮಗಳ ಮಾರ್ಗದರ್ಶನ',
        'ಕೋರ್ ಶಕ್ತಿ ಮತ್ತು ಸರಿಯಾದ ದೇಹ ಭಂಗಿಯ ಸುಧಾರಣೆ',
        'ಹೊಸಬರಿಂದ ಅನುಭವಿಗಳವರೆಗೆ ಸೂಕ್ತವಾದ ವ್ಯಾಯಾಮ ಯೋಜನೆ',
      ],
    },
    shifts: {
      en: 'Mon–Sat · 5:00 AM–12:00 PM & 5:00 PM–10:00 PM',
      kn: 'ಸೋಮ–ಶನಿ · ಬೆ. 5:00–12:00 & ಸಂ. 5:00–10:00',
    },
    coachTag: { en: 'Coach-Guided Floor', kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ' },
    image: PROGRAM_IMAGES.strength,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about Strength Training.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಶಕ್ತಿ ತರಬೇತಿ (Strength Training) ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
  {
    id: 'personal',
    title: { en: 'Personal Training', kn: 'ವೈಯಕ್ತಿಕ ತರಬೇತಿ' },
    shortTag: { en: '1-on-1 Guidance', kn: 'ನೇರ ಮಾರ್ಗದರ್ಶನ' },
    summary: {
      en: 'Tailored routines with dedicated coach attention.',
      kn: 'ನಿಮ್ಮ ಗುರಿಗೆ ತಕ್ಕಂತೆ ನೇರ ತರಬೇತುದಾರರ ನೆರವು.',
    },
    description: {
      en: 'Work directly with an experienced floor trainer who corrects your form, tracks weekly consistency, and adapts each workout to your fitness goal.',
      kn: 'ನಿಮ್ಮ ದೇಹದ ಸ್ಥಿತಿ ಮತ್ತು ಗುರಿಗೆ ಅನುಗುಣವಾಗಿ ತಂತ್ರವನ್ನು ಸರಿಪಡಿಸುತ್ತಾ, ಪ್ರತಿದಿನ ಪ್ರಗತಿಯನ್ನು ಗಮನಿಸುವ ವೈಯಕ್ತಿಕ ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ.',
    },
    focusPoints: {
      en: [
        'Individual workout split matched to your schedule & goal',
        'Hands-on form correction and injury-safe spotting',
        'Consistent accountability across morning or evening shift',
        'Practical everyday nutrition habits to support training',
      ],
      kn: [
        'ನಿಮ್ಮ ಸಮಯ ಮತ್ತು ಗುರಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ವೈಯಕ್ತಿಕ ವ್ಯಾಯಾಮ ಪಟ್ಟಿ',
        'ಸುರಕ್ಷಿತ ಸ್ಪಾಟಿಂಗ್ ಮತ್ತು ನೇರ ದೇಹ ಭಂಗಿಯ ತಿದ್ದುಪಡಿ',
        'ಬೆಳಗಿನ ಅಥವಾ ಸಂಜೆಯ ಶಿಫ್ಟ್‌ನಲ್ಲಿ ನಿಯಮಿತ ಮಾರ್ಗದರ್ಶನ',
        'ವ್ಯಾಯಾಮಕ್ಕೆ ಪೂರಕವಾದ ಸರಳ ಆಹಾರ ಕ್ರಮದ ಸಲಹೆಗಳು',
      ],
    },
    shifts: {
      en: 'Flexible slots in Morning & Evening shifts (Mon–Sat)',
      kn: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಅನುಕೂಲಕರ ಸಮಯ (ಸೋಮ–ಶನಿ)',
    },
    coachTag: { en: '1-on-1 Coach Support', kn: '1-ಆನ್-1 ತರಬೇತುದಾರರ ನೆರವು' },
    image: PROGRAM_IMAGES.personal,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about Personal Training.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ವೈಯಕ್ತಿಕ ತರಬೇತಿ (Personal Training) ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
  {
    id: 'weight-loss',
    title: { en: 'Weight Loss', kn: 'ತೂಕ ಇಳಿಕೆ' },
    shortTag: { en: 'Fat Loss & Tone', kn: 'ಕೊಬ್ಬು ಕಡಿಮೆ ಮಾಡಿ' },
    summary: {
      en: 'Balanced resistance and high-energy conditioning.',
      kn: 'ಸಮತೋಲಿತ ವ್ಯಾಯಾಮ ಮತ್ತು ಕ್ಯಾಲೋರಿ ಬರ್ನ್ ತರಬೇತಿ.',
    },
    description: {
      en: 'Sustainable fat-loss training that blends strength circuits, metabolic conditioning, and guided cardio so you lose inches while keeping energy high.',
      kn: 'ದೇಹದ ಶಕ್ತಿಯನ್ನು ಉಳಿಸಿಕೊಂಡು ಆರೋಗ್ಯಕರವಾಗಿ ತೂಕ ಇಳಿಸಿಕೊಳ್ಳಲು ಸ್ಟ್ರೆಂತ್ ಸರ್ಕ್ಯೂಟ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ ತರಬೇತಿಯ ಸಮತೋಲಿತ ಸಂಯೋಜನೆ.',
    },
    focusPoints: {
      en: [
        'Fat-burning circuit training that protects lean muscle',
        'Paced cardio intervals suited to your starting stamina',
        'Simple daily lifestyle and hydration tips',
        'Supportive options in the separate ladies safe zone',
      ],
      kn: [
        'ಸ್ನಾಯು ಶಕ್ತಿಯನ್ನು ಉಳಿಸಿಕೊಂಡು ಕೊಬ್ಬು ಕರಗಿಸುವ ಸರ್ಕ್ಯೂಟ್ ತರಬೇತಿ',
        'ನಿಮ್ಮ ಶಕ್ತಿಗೆ ತಕ್ಕಂತೆ ಹಂತ ಹಂತದ ಕಾರ್ಡಿಯೋ ಅಭ್ಯಾಸ',
        'ದೈನಂದಿನ ಸರಳ ಜೀವನಶೈಲಿ ಮತ್ತು ನೀರಿನ ಸೇವನೆಯ ಸಲಹೆ',
        'ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗದಲ್ಲಿಯೂ ಲಭ್ಯ',
      ],
    },
    shifts: {
      en: 'Mon–Sat · 5:00 AM–12:00 PM & 5:00 PM–10:00 PM',
      kn: 'ಸೋಮ–ಶನಿ · ಬೆ. 5:00–12:00 & ಸಂ. 5:00–10:00',
    },
    coachTag: { en: 'Coach-Guided Floor', kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ' },
    image: PROGRAM_IMAGES['weight-loss'],
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about the Weight Loss program.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ತೂಕ ಇಳಿಕೆ (Weight Loss) ತರಬೇತಿ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
  {
    id: 'muscle',
    title: { en: 'Muscle Building', kn: 'ಸ್ನಾಯು ಬೆಳವಣಿಗೆ' },
    shortTag: { en: 'Hypertrophy', kn: 'ಹೈಪರ್‌ಟ್ರೋಫಿ' },
    summary: {
      en: 'Focused hypertrophy splits for clean size.',
      kn: 'ದೇಹದ ಆಕಾರ ಮತ್ತು ಸ್ನಾಯು ಬಲಕ್ಕಾಗಿ ವ್ಯವಸ್ಥಿತ ತರಬೇತಿ.',
    },
    description: {
      en: 'Targeted muscle-group splits designed to improve symmetry, volume, and controlled strength gains using reliable racks, cables, and free weights.',
      kn: 'ಕೇಬಲ್ ಯಂತ್ರಗಳು, ರಾಕ್‌ಗಳು ಮತ್ತು ಫ್ರೀ ವೇಟ್‌ಗಳೊಂದಿಗೆ ಸಮತೋಲಿತ ಸ್ನಾಯು ಬೆಳವಣಿಗೆ ಮತ್ತು ದೇಹದ ಆಕಾರಕ್ಕಾಗಿ ವಿಶೇಷ ತರಬೇತಿ.',
    },
    focusPoints: {
      en: [
        'Push/pull/legs and upper/lower structured splits',
        'Controlled tempo and mind-muscle connection drills',
        'Balanced chest, back, shoulder, arm, and leg volume',
        'Recovery-smart guidance to keep joints feeling strong',
      ],
      kn: [
        'ವ್ಯವಸ್ಥಿತ ಪುಶ್/ಪುಲ್/ಲೆಗ್ಸ್ ಮತ್ತು ಅಪ್ಪರ್/ಲೋವರ್ ವ್ಯಾಯಾಮ ಯೋಜನೆ',
        'ನಿಯಂತ್ರಿತ ವೇಗ ಮತ್ತು ಸರಿಯಾದ ಸ್ನಾಯು ತೊಡಗಿಸುವಿಕೆ',
        'ಎದೆ, ಬೆನ್ನು, ಭುಜ, ಕೈ ಮತ್ತು ಕಾಲುಗಳ ಸಮತೋಲಿತ ಬೆಳವಣಿಗೆ',
        'ಕೀಲುಗಳ ಸುರಕ್ಷತೆ ಮತ್ತು ಸರಿಯಾದ ವಿಶ್ರಾಂತಿ ಮಾರ್ಗದರ್ಶನ',
      ],
    },
    shifts: {
      en: 'Mon–Sat · 5:00 AM–12:00 PM & 5:00 PM–10:00 PM',
      kn: 'ಸೋಮ–ಶನಿ · ಬೆ. 5:00–12:00 & ಸಂ. 5:00–10:00',
    },
    coachTag: { en: 'Coach-Guided Floor', kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ' },
    image: PROGRAM_IMAGES.muscle,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about Muscle Building.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಸ್ನಾಯು ಬೆಳವಣಿಗೆ (Muscle Building) ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
  {
    id: 'cardio',
    title: { en: 'Cardio & Conditioning', kn: 'ಕಾರ್ಡಿಯೋ & ಕಂಡೀಷನಿಂಗ್' },
    shortTag: { en: 'Stamina & Heart', kn: 'ಉಸಿರು ಮತ್ತು ಚುರುಕುತನ' },
    summary: {
      en: 'Boost endurance, speed, and daily energy.',
      kn: 'ದಿನವಿಡೀ ಚುರುಕುತನ ಮತ್ತು ಉತ್ತಮ ಸ್ಟಾಮಿನಾಗಾಗಿ.',
    },
    description: {
      en: 'Energizing cardio and conditioning workouts to raise heart-health endurance, sharpen stamina, and keep your whole routine light and active.',
      kn: 'ಹೃದಯದ ಆರೋಗ್ಯ, ಸ್ಟಾಮಿನಾ ಮತ್ತು ದೈನಂದಿನ ಚೈತನ್ಯವನ್ನು ಹೆಚ್ಚಿಸಲು ಪರಿಣಾಮಕಾರಿ ಕಾರ್ಡಿಯೋ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್ ವ್ಯಾಯಾಮಗಳು.',
    },
    focusPoints: {
      en: [
        'Treadmill and conditioning intervals for lasting stamina',
        'Full-body mobility warm-ups and cooldown routines',
        'Active recovery days that complement heavy lifting',
        'Welcoming pace for newcomers building workout habits',
      ],
      kn: [
        'ನಿರಂತರ ಸ್ಟಾಮಿನಾಕ್ಕಾಗಿ ಟ್ರೆಡ್‌ಮಿಲ್ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್ ವ್ಯಾಯಾಮಗಳು',
        'ಪೂರ್ಣ ದೇಹದ ವಾರ್ಮ್-ಅಪ್ ಮತ್ತು ಕೂಲ್-ಡೌನ್ ಅಭ್ಯಾಸಗಳು',
        'ವೇಟ್ ಲಿಫ್ಟಿಂಗ್‌ಗೆ ಪೂರಕವಾದ ಲಘು ರಿಕವರಿ ಸೆಷನ್‌ಗಳು',
        'ಹೊಸದಾಗಿ ಜಿಮ್ ಸೇರುವವರಿಗೆ ಆರಾಮದಾಯಕ ವೇಗ',
      ],
    },
    shifts: {
      en: 'Mon–Sat · 5:00 AM–12:00 PM & 5:00 PM–10:00 PM',
      kn: 'ಸೋಮ–ಶನಿ · ಬೆ. 5:00–12:00 & ಸಂ. 5:00–10:00',
    },
    coachTag: { en: 'Coach-Guided Floor', kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ' },
    image: PROGRAM_IMAGES.cardio,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to enquire about Cardio & Conditioning.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಕಾರ್ಡಿಯೋ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
    },
  },
];

export const TRAINERS_COPY = {
  eyebrow: { en: 'COACHING TEAM', kn: 'ತರಬೇತುದಾರರ ತಂಡ' },
  headlineTop: { en: 'EXPERT', kn: 'ನುರಿತ' },
  headlineAccent: { en: 'TRAINERS', kn: 'ತರಬೇತುದಾರರು' },
  subtitle: {
    en: 'Hands-on personal trainer guidance across morning and evening shifts at R FITNESS, Harihar — including dedicated coaching for women.',
    kn: 'ಹರಿಹರದ ಆರ್ ಫಿಟ್‌ನೆಸ್‌ನಲ್ಲಿ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ನೇರ ಮಾರ್ಗದರ್ಶನ — ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗದ ತರಬೇತಿಯೂ ಸೇರಿದೆ.',
  },
  demoNotice: {
    en: 'Demo coach profiles — swap names, credentials & portraits with actual R FITNESS coaches before launch.',
    kn: 'ಡೆಮೊ ತರಬೇತುದಾರರ ವಿವರಗಳು — ಬಿಡುಗಡೆಯ ಮೊದಲು ನಿಜವಾದ ಆರ್ ಫಿಟ್‌ನೆಸ್ ತರಬೇತುದಾರರ ಹೆಸರು ಮತ್ತು ಫೋಟೋಗಳನ್ನು ನವೀಕರಿಸಿ.',
  },
  viewProfile: { en: 'VIEW PROFILE', kn: 'ವಿವರ ನೋಡಿ' },
  modal: {
    specialtiesTitle: { en: 'Focus Specialties', kn: 'ವಿಶೇಷ ತರಬೇತಿ ಕ್ಷೇತ್ರಗಳು' },
    approachTitle: { en: 'Coaching Focus', kn: 'ಮಾರ್ಗದರ್ಶನ ವಿಧಾನ' },
    shiftsLabel: { en: 'Available Shifts', kn: 'ಲಭ್ಯವಿರುವ ಶಿಫ್ಟ್‌ಗಳು' },
    bookTrialCta: { en: 'BOOK A TRIAL ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಟ್ರಯಲ್ ಬುಕ್ ಮಾಡಿ' },
    membershipCta: { en: 'VIEW MEMBERSHIP PLANS', kn: 'ಸದಸ್ಯತ್ವ ಯೋಜನೆಗಳು ನೋಡಿ' },
    closeAria: { en: 'Close trainer profile modal', kn: 'ತರಬೇತುದಾರರ ವಿವರ ವಿಂಡೋ ಮುಚ್ಚಿ' },
  },
} as const;

// Demo coach profile — replace with actual R FITNESS coach names, experience & certifications before final client launch
export const TRAINERS_DATA: readonly TrainerItem[] = [
  {
    id: 'head',
    name: { en: 'Head Strength Coach', kn: 'ಮುಖ್ಯ ಶಕ್ತಿ ತರಬೇತುದಾರರು' },
    role: { en: 'Strength & Hypertrophy', kn: 'ಶಕ್ತಿ ಮತ್ತು ಸ್ನಾಯು ಬೆಳವಣಿಗೆ' },
    badge: { en: 'LEAD COACH', kn: 'ಮುಖ್ಯ ತರಬೇತುದಾರರು' },
    specialties: {
      en: ['Compound Lifts', 'Hypertrophy', 'Form Coaching'],
      kn: ['ವೇಟ್ ಲಿಫ್ಟಿಂಗ್', 'ಸ್ನಾಯು ಬೆಳವಣಿಗೆ', 'ಸರಿಯಾದ ತಂತ್ರ'],
    },
    shifts: {
      en: 'Morning & Evening (Mon–Sat)',
      kn: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ (ಸೋಮ–ಶನಿ)',
    },
    bio: {
      en: 'Leads structured strength and muscle-building blocks with strict attention to safe barbell technique, steady progression, and balanced recovery across both shifts.',
      kn: 'ಸುರಕ್ಷಿತ ಬಾರ್‌ಬೆಲ್ ತಂತ್ರ, ಹಂತ ಹಂತದ ತೂಕ ಏರಿಕೆ ಮತ್ತು ಸಮತೋಲಿತ ವಿಶ್ರಾಂತಿಗೆ ಒತ್ತು ನೀಡುತ್ತಾ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಎರಡೂ ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಶಕ್ತಿ ತರಬೇತಿ ನೀಡುತ್ತಾರೆ.',
    },
    approachPoints: {
      en: [
        'Safe squat, bench, deadlift, and dumbbell progression',
        'Structured weekly splits tailored to beginners and regulars',
        'Posture and joint-friendly movement checks every session',
      ],
      kn: [
        'ಸುರಕ್ಷಿತ ಸ್ಕ್ವಾಟ್, ಬೆಂಚ್, ಡೆಡ್‌ಲಿಫ್ಟ್ ಮತ್ತು ಡಂಬ್‌ಬೆಲ್ ಅಭ್ಯಾಸ',
        'ಹೊಸಬರು ಮತ್ತು ನಿಯಮಿತ ಸದಸ್ಯರಿಗೆ ವ್ಯವಸ್ಥಿತ ವಾರದ ಯೋಜನೆ',
        'ಪ್ರತಿ ಸೆಷನ್‌ನಲ್ಲಿ ದೇಹ ಭಂಗಿ ಮತ್ತು ಕೀಲುಗಳ ಸುರಕ್ಷತೆಯ ಗಮನ',
      ],
    },
    image: SITE_ASSETS.trainerHead,
    objectPosition: TRAINER_OBJECT_POSITION.head,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I would like to book a trial session with the Head Strength Coach (Strength & Hypertrophy).',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಮುಖ್ಯ ಶಕ್ತಿ ತರಬೇತುದಾರರ (Strength & Hypertrophy) ಜೊತೆ ಟ್ರಯಲ್ ಸೆಷನ್ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.',
    },
  },
  {
    id: 'personal',
    name: { en: 'Personal Training Coach', kn: 'ವೈಯಕ್ತಿಕ ತರಬೇತುದಾರರು' },
    role: { en: 'Weight Loss & Conditioning', kn: 'ತೂಕ ಇಳಿಕೆ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್' },
    badge: { en: '1-ON-1 COACH', kn: '1-ಆನ್-1 ಮಾರ್ಗದರ್ಶನ' },
    specialties: {
      en: ['Fat Loss', 'Conditioning', '1-on-1 Tracking'],
      kn: ['ತೂಕ ಇಳಿಕೆ', 'ಕಂಡೀಷನಿಂಗ್', 'ನೇರ ಮಾರ್ಗದರ್ಶನ'],
    },
    shifts: {
      en: 'Morning & Evening (Mon–Sat)',
      kn: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ (ಸೋಮ–ಶನಿ)',
    },
    bio: {
      en: 'Works closely with members focused on sustainable fat loss, stamina, and daily energy through practical circuit routines and consistent accountability.',
      kn: 'ಆರೋಗ್ಯಕರವಾಗಿ ತೂಕ ಇಳಿಸಿಕೊಳ್ಳಲು, ಸ್ಟಾಮಿನಾ ಹೆಚ್ಚಿಸಲು ಮತ್ತು ದಿನನಿತ್ಯದ ಚುರುಕುತನಕ್ಕಾಗಿ ಸರಳ ಸರ್ಕ್ಯೂಟ್ ವ್ಯಾಯಾಮಗಳೊಂದಿಗೆ ನೇರ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ.',
    },
    approachPoints: {
      en: [
        'Goal-specific fat-loss circuits paired with paced cardio',
        'Realistic everyday habit and hydration guidance',
        'Consistent floor supervision and weekly progress check-ins',
      ],
      kn: [
        'ನಿಮ್ಮ ಗುರಿಗೆ ತಕ್ಕಂತೆ ಕೊಬ್ಬು ಕರಗಿಸುವ ಸರ್ಕ್ಯೂಟ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ',
        'ದೈನಂದಿನ ಸರಳ ಅಭ್ಯಾಸ ಮತ್ತು ನೀರಿನ ಸೇವನೆಯ ಮಾರ್ಗದರ್ಶನ',
        'ನಿಯಮಿತ ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ವಾರದ ಪ್ರಗತಿ ಪರಿಶೀಲನೆ',
      ],
    },
    image: SITE_ASSETS.trainerPersonal,
    objectPosition: TRAINER_OBJECT_POSITION.personal,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I would like to book a trial session with the Personal Training & Fat Loss Coach.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ವೈಯಕ್ತಿಕ ತರಬೇತಿ ಮತ್ತು ತೂಕ ಇಳಿಕೆ ತರಬೇತುದಾರರ ಜೊತೆ ಟ್ರಯಲ್ ಸೆಷನ್ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.',
    },
  },
  {
    id: 'ladies',
    name: { en: "Women's Fitness Coach", kn: 'ಮಹಿಳಾ ಫಿಟ್‌ನೆಸ್ ತರಬೇತುದಾರರು' },
    role: { en: 'Separate Ladies Safe Zone', kn: 'ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗ' },
    badge: { en: 'WOMEN SAFE ZONE', kn: 'ಮಹಿಳೆಯರ ವಿಭಾಗ' },
    specialties: {
      en: ['Ladies Safe Zone', 'Strength & Tone', 'Mobility'],
      kn: ['ಸುರಕ್ಷಿತ ವಿಭಾಗ', 'ಶಕ್ತಿ ಮತ್ತು ಟೋನಿಂಗ್', 'ಫ್ಲೆಕ್ಸಿಬಿಲಿಟಿ'],
    },
    shifts: {
      en: 'Morning & Evening (Mon–Sat)',
      kn: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ (ಸೋಮ–ಶನಿ)',
    },
    bio: {
      en: 'Guides women of all experience levels inside the separate, comfortable workout area — building strength, confidence, and sustainable fitness habits.',
      kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಇರುವ ಪ್ರತ್ಯೇಕ, ಆರಾಮದಾಯಕ ವ್ಯಾಯಾಮ ವಿಭಾಗದಲ್ಲಿ ಹೊಸಬರು ಹಾಗೂ ನಿಯಮಿತ ಸದಸ್ಯರಿಗೆ ಶಕ್ತಿ ಮತ್ತು ಆತ್ಮವಿಶ್ವಾಸ ಹೆಚ್ಚಿಸುವ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ.',
    },
    approachPoints: {
      en: [
        'Supportive onboarding inside the separate women-only floor',
        'Toning, core strength, and low-impact stamina options',
        'Safe, respectful pace suited to beginners and busy schedules',
      ],
      kn: [
        'ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ವಿಭಾಗದಲ್ಲಿ ಸುರಕ್ಷಿತ ಮತ್ತು ಆರಾಮದಾಯಕ ಆರಂಭ',
        'ದೇಹದ ಟೋನಿಂಗ್, ಕೋರ್ ಬಲ ಮತ್ತು ಸ್ಟಾಮಿನಾ ವ್ಯಾಯಾಮಗಳು',
        'ಹೊಸಬರು ಮತ್ತು ದೈನಂದಿನ ಕೆಲಸದ ವೇಳಾಪಟ್ಟಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ವೇಗ',
      ],
    },
    image: SITE_ASSETS.trainerLadies,
    objectPosition: TRAINER_OBJECT_POSITION.ladies,
    whatsappMsg: {
      en: "Hello R FITNESS Harihar! I would like to book a trial session with the Women's Fitness Coach in the Separate Ladies Safe Zone.",
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗದಲ್ಲಿ ಮಹಿಳಾ ಫಿಟ್‌ನೆಸ್ ತರಬೇತುದಾರರ ಜೊತೆ ಟ್ರಯಲ್ ಸೆಷನ್ ಬುಕ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.',
    },
  },
];

export const TRANSFORMATIONS_COPY = {
  eyebrow: { en: 'MEMBER PROGRESS', kn: 'ಸದಸ್ಯರ ಪ್ರಗತಿ' },
  headlineTop: { en: 'REAL', kn: 'ನೈಜ' },
  headlineAccent: { en: 'TRANSFORMATIONS', kn: 'ಪರಿವರ್ತನೆಗಳು' },
  subtitle: {
    en: 'Drag the gold divider left or right — or use arrow keys — to preview structured training outcomes over consistent weeks.',
    kn: 'ನಿರಂತರ ವಾರಗಳ ವ್ಯವಸ್ಥಿತ ತರಬೇತಿಯ ಫಲಿತಾಂಶದ ಮಾದರಿಯನ್ನು ನೋಡಲು ಚಿನ್ನದ ರೇಖೆಯನ್ನು ಎಡಕ್ಕೆ ಅಥವಾ ಬಲಕ್ಕೆ ಎಳೆಯಿರಿ.',
  },
  beforeLabel: { en: 'BEFORE', kn: 'ಮೊದಲು' },
  afterLabel: { en: 'AFTER', kn: 'ನಂತರ' },
  sliderAria: {
    en: 'Before and after comparison slider',
    kn: 'ಮೊದಲು ಮತ್ತು ನಂತರ ಹೋಲಿಕೆ ಸ್ಲೈಡರ್',
  },
  focusHeading: { en: 'Training Focus', kn: 'ತರಬೇತಿಯ ಗಮನ' },
  sampleNote: {
    en: 'Sample demo previews — replace with real R FITNESS member photos with consent.',
    kn: 'ಮಾದರಿ ಡೆಮೊ ಚಿತ್ರಗಳು — ಸದಸ್ಯರ ಅನುಮತಿಯೊಂದಿಗೆ ನಿಜವಾದ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಫೋಟೋಗಳನ್ನು ಬದಲಿಸಿ.',
  },
  primaryCta: { en: 'START YOUR JOURNEY', kn: 'ನಿಮ್ಮ ಪಯಣ ಆರಂಭಿಸಿ' },
  secondaryCta: { en: 'ENQUIRE ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವಿಚಾರಿಸಿ' },
} as const;

// Sample demo transformation stories — replace with real consented R FITNESS member photos & quotes before launch
export const TRANSFORMATIONS_DATA: readonly TransformationStory[] = [
  {
    id: '01',
    goalBadge: { en: 'Fat Loss & Conditioning', kn: 'ತೂಕ ಇಳಿಕೆ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್' },
    duration: { en: '12 Weeks', kn: '12 ವಾರಗಳು' },
    title: {
      en: '12 Weeks · Fat Loss & Conditioning',
      kn: '12 ವಾರಗಳು · ತೂಕ ಇಳಿಕೆ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್',
    },
    focusPoints: {
      en: [
        'Structured compound strength plus paced conditioning blocks',
        'Consistent morning or evening shift routine (5–6 days/week)',
        'Practical everyday habits supporting steady energy & stamina',
      ],
      kn: [
        'ವ್ಯವಸ್ಥಿತ ಶಕ್ತಿ ತರಬೇತಿ ಮತ್ತು ಹಂತ ಹಂತದ ಕಂಡೀಷನಿಂಗ್ ಅಭ್ಯಾಸ',
        'ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಶಿಫ್ಟ್‌ನಲ್ಲಿ ನಿಯಮಿತ ಹಾಜರಾತಿ (ವಾರಕ್ಕೆ 5–6 ದಿನ)',
        'ನಿರಂತರ ಶಕ್ತಿ ಮತ್ತು ಸ್ಟಾಮಿನಾಗೆ ಪೂರಕವಾದ ಸರಳ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳು',
      ],
    },
    quote: {
      en: 'Showing up to the same shift with steady coach guidance made every single week easier and stronger.',
      kn: 'ಪ್ರತಿದಿನ ಒಂದೇ ಶಿಫ್ಟ್‌ಗೆ ಬಂದು ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಅಭ್ಯಾಸ ಮಾಡಿದ್ದರಿಂದ ಪ್ರತಿ ವಾರ ಸುಲಭ ಮತ್ತು ಬಲಿಷ್ಠವಾಯಿತು.',
    },
    caption: {
      en: 'Sample demo preview — replace with real R FITNESS member photos with consent.',
      kn: 'ಮಾದರಿ ಡೆಮೊ ಚಿತ್ರ — ಸದಸ್ಯರ ಅನುಮತಿಯೊಂದಿಗೆ ನಿಜವಾದ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಫೋಟೋಗಳನ್ನು ಬದಲಿಸಿ.',
    },
    beforeImage: SITE_ASSETS.transform1Before,
    afterImage: SITE_ASSETS.transform1After,
    beforePosition: TRANSFORM_OBJECT_POSITION.transform1Before,
    afterPosition: TRANSFORM_OBJECT_POSITION.transform1After,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to start a 12-week Fat Loss & Conditioning routine.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ನಾನು 12 ವಾರಗಳ ತೂಕ ಇಳಿಕೆ ಮತ್ತು ಕಂಡೀಷನಿಂಗ್ ತರಬೇತಿ ಆರಂಭಿಸಲು ಬಯಸುತ್ತೇನೆ.',
    },
  },
  {
    id: '02',
    goalBadge: { en: 'Muscle Building', kn: 'ಸ್ನಾಯು ಬೆಳವಣಿಗೆ' },
    duration: { en: '16 Weeks', kn: '16 ವಾರಗಳು' },
    title: {
      en: '16 Weeks · Muscle Building',
      kn: '16 ವಾರಗಳು · ಸ್ನಾಯು ಬೆಳವಣಿಗೆ',
    },
    focusPoints: {
      en: [
        'Progressive overload on barbells, dumbbells, and cable stacks',
        'Focused upper/lower hypertrophy splits with form supervision',
        'Balanced rest days and protein-conscious everyday meals',
      ],
      kn: [
        'ಬಾರ್‌ಬೆಲ್, ಡಂಬ್‌ಬೆಲ್ ಮತ್ತು ಕೇಬಲ್‌ಗಳಲ್ಲಿ ಹಂತ ಹಂತದ ತೂಕ ಏರಿಕೆ',
        'ತಂತ್ರದ ಮೇಲ್ವಿಚಾರಣೆಯೊಂದಿಗೆ ಅಪ್ಪರ್/ಲೋವರ್ ಸ್ನಾಯು ಬೆಳವಣಿಗೆ ಯೋಜನೆ',
        'ಸಮತೋಲಿತ ವಿಶ್ರಾಂತಿ ಮತ್ತು ಪ್ರೋಟೀನ್‌ಯುಕ್ತ ದೈನಂದಿನ ಆಹಾರ ಅಭ್ಯಾಸ',
      ],
    },
    quote: {
      en: 'Clean form checks and progressive targets turned random workouts into real strength and clean muscle gain.',
      kn: 'ಸರಿಯಾದ ತಂತ್ರದ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ನಿಯಮಿತ ಗುರಿಗಳು ನನ್ನ ವ್ಯಾಯಾಮವನ್ನು ನೈಜ ಶಕ್ತಿ ಮತ್ತು ಸ್ನಾಯು ಬೆಳವಣಿಗೆಯಾಗಿ ಬದಲಾಯಿಸಿದವು.',
    },
    caption: {
      en: 'Sample demo preview — replace with real R FITNESS member photos with consent.',
      kn: 'ಮಾದರಿ ಡೆಮೊ ಚಿತ್ರ — ಸದಸ್ಯರ ಅನುಮತಿಯೊಂದಿಗೆ ನಿಜವಾದ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಫೋಟೋಗಳನ್ನು ಬದಲಿಸಿ.',
    },
    beforeImage: SITE_ASSETS.transform2Before,
    afterImage: SITE_ASSETS.transform2After,
    beforePosition: TRANSFORM_OBJECT_POSITION.transform2Before,
    afterPosition: TRANSFORM_OBJECT_POSITION.transform2After,
    whatsappMsg: {
      en: 'Hello R FITNESS Harihar! I want to start a 16-week Muscle Building routine.',
      kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ನಾನು 16 ವಾರಗಳ ಸ್ನಾಯು ಬೆಳವಣಿಗೆ ತರಬೇತಿ ಆರಂಭಿಸಲು ಬಯಸುತ್ತೇನೆ.',
    },
  },
];

// Demo pricing — confirm exact fees, durations, registration charges & inclusions with R FITNESS owner before final launch
export const MEMBERSHIP_PLANS: readonly MembershipPlan[] = [
  {
    id: 'basic',
    name: { en: 'Basic', kn: 'ಬೇಸಿಕ್' },
    price: '₹599',
    priceNumber: 599,
    period: { en: '/ month', kn: '/ ತಿಂಗಳು' },
    tagline: {
      en: 'Essential floor access for steady daily workouts.',
      kn: 'ನಿಯಮಿತ ದೈನಂದಿನ ವ್ಯಾಯಾಮಕ್ಕೆ ಅಗತ್ಯ ಜಿಮ್ ಪ್ರವೇಶ.',
    },
    features: {
      en: [
        'Gym floor access (Morning or Evening shift)',
        'Well-maintained strength & cardio equipment',
        'Basic equipment induction guidance',
        'Locker & changing area access',
      ],
      kn: [
        'ಜಿಮ್ ಫ್ಲೋರ್ ಪ್ರವೇಶ (ಬೆಳಗಿನ ಅಥವಾ ಸಂಜೆಯ ಶಿಫ್ಟ್)',
        'ಉತ್ತಮವಾಗಿ ನಿರ್ವಹಿಸಲಾದ ಸ್ಟ್ರೆಂತ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ ಯಂತ್ರಗಳು',
        'ಆರಂಭಿಕ ಉಪಕರಣ ಬಳಕೆಯ ಮೂಲ ಮಾರ್ಗದರ್ಶನ',
        'ಲಾಕರ್ ಮತ್ತು ಚೇಂಜಿಂಗ್ ರೂಮ್ ಸೌಲಭ್ಯ',
      ],
    },
    deskNote: {
      en: 'Pay at Gym Desk · Paper Confirmation',
      kn: 'ಜಿಮ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿ · ಪೇಪರ್ ದೃಢೀಕರಣ',
    },
    cta: { en: 'SELECT PLAN', kn: 'ಯೋಜನೆ ಆಯ್ಕೆ ಮಾಡಿ' },
  },
  {
    id: 'standard',
    name: { en: 'Standard', kn: 'ಸ್ಟ್ಯಾಂಡರ್ಡ್' },
    price: '₹899',
    priceNumber: 899,
    period: { en: '/ month', kn: '/ ತಿಂಗಳು' },
    tagline: {
      en: 'Best balance of shift flexibility, guidance & safe space.',
      kn: 'ಶಿಫ್ಟ್ ಅನುಕೂಲ, ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಸುರಕ್ಷಿತ ವಿಭಾಗದ ಉತ್ತಮ ಆಯ್ಕೆ.',
    },
    badge: { en: 'MOST POPULAR', kn: 'ಅತ್ಯಂತ ಜನಪ್ರಿಯ' },
    highlighted: true,
    features: {
      en: [
        'Dual shift flexibility (5:00 AM–12:00 PM or 5:00 PM–10:00 PM)',
        'Full strength & cardio floor access',
        'Separate Ladies Safe Zone access (for women)',
        'Structured workout split chart',
        'Periodic floor trainer check-ins',
      ],
      kn: [
        'ಎರಡು ಶಿಫ್ಟ್‌ಗಳ ಅನುಕೂಲ (ಬೆ. 5:00–ಮ. 12:00 ಅಥವಾ ಸಂ. 5:00–ರಾ. 10:00)',
        'ಸಂಪೂರ್ಣ ಸ್ಟ್ರೆಂತ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ ಪ್ರವೇಶ',
        'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗದ ಪ್ರವೇಶ',
        'ವ್ಯವಸ್ಥಿತ ವ್ಯಾಯಾಮ ಪಟ್ಟಿ (ವರ್ಕೌಟ್ ಸ್ಪ್ಲಿಟ್)',
        'ನಿಯಮಿತ ತರಬೇತುದಾರರ ಪ್ರಗತಿ ಪರಿಶೀಲನೆ',
      ],
    },
    deskNote: {
      en: 'Pay at Gym Desk · Paper Confirmation',
      kn: 'ಜಿಮ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿ · ಪೇಪರ್ ದೃಢೀಕರಣ',
    },
    cta: { en: 'SELECT PLAN', kn: 'ಯೋಜನೆ ಆಯ್ಕೆ ಮಾಡಿ' },
  },
  {
    id: 'pt',
    name: { en: 'Personal Training', kn: 'ವೈಯಕ್ತಿಕ ತರಬೇತಿ' },
    // Confirm exact PT fee & session count with owner
    price: '₹1,499',
    priceNumber: 1499,
    period: { en: '/ month', kn: '/ ತಿಂಗಳು' },
    tagline: {
      en: 'Dedicated 1-on-1 coaching built around your exact goal.',
      kn: 'ನಿಮ್ಮ ಗುರಿಗೆ ತಕ್ಕಂತೆ ನೇರ 1-ಆನ್-1 ತರಬೇತುದಾರರ ನೆರವು.',
    },
    features: {
      en: [
        'Dedicated coach guidance every workout',
        'Custom fat-loss or muscle-gain tracking',
        'Live form correction & safe spotting',
        'Priority morning or evening shift slot',
      ],
      kn: [
        'ಪ್ರತಿ ವ್ಯಾಯಾಮದಲ್ಲೂ ನೇರ ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ',
        'ತೂಕ ಇಳಿಕೆ ಅಥವಾ ಸ್ನಾಯು ಬೆಳವಣಿಗೆಯ ವೈಯಕ್ತಿಕ ಟ್ರ್ಯಾಕಿಂಗ್',
        'ಸರಿಯಾದ ದೇಹ ಭಂಗಿಯ ತಿದ್ದುಪಡಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಸ್ಪಾಟಿಂಗ್',
        'ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಶಿಫ್ಟ್‌ನಲ್ಲಿ ಆದ್ಯತೆಯ ಸಮಯ',
      ],
    },
    deskNote: {
      en: 'Pay at Gym Desk · Paper Confirmation',
      kn: 'ಜಿಮ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿ · ಪೇಪರ್ ದೃಢೀಕರಣ',
    },
    cta: { en: 'SELECT PLAN', kn: 'ಯೋಜನೆ ಆಯ್ಕೆ ಮಾಡಿ' },
  },
];

export const MEMBERSHIP_COPY = {
  eyebrow: { en: 'FLEXIBLE DESK REGISTRATION', kn: 'ಸುಲಭ ಕೌಂಟರ್ ನೋಂದಣಿ' },
  headlineTop: { en: 'MEMBERSHIP', kn: 'ಸದಸ್ಯತ್ವ' },
  headlineAccent: { en: 'PLANS', kn: 'ಯೋಜನೆಗಳು' },
  subtitle: {
    en: 'Pick a plan below to reserve your preferred shift and generate a free Paper Confirmation Slip for the R FITNESS reception desk in Harihar.',
    kn: 'ನಿಮ್ಮ ಅನುಕೂಲಕರ ಶಿಫ್ಟ್ ಕಾಯ್ದಿರಿಸಲು ಕೆಳಗಿನ ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ ಮತ್ತು ಹರಿಹರದ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಕೌಂಟರ್‌ಗಾಗಿ ಉಚಿತ ಪೇಪರ್ ದೃಢೀಕರಣ ಚೀಟಿ ಪಡೆಯಿರಿ.',
  },
  billingNote: {
    en: 'Zero online payment required — reserve your slot on WhatsApp and confirm at the R FITNESS desk (Paper Confirmation Slip) on PB Rd, Opp. SBI Bank, Harihar.',
    kn: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ ಅಗತ್ಯವಿಲ್ಲ — ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸ್ಲಾಟ್ ಕಾಯ್ದಿರಿಸಿ ಮತ್ತು ಹರಿಹರದ ಪಿ.ಬಿ. ರಸ್ತೆ, ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು ಇರುವ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಪೇಪರ್ ಚೀಟಿಯೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.',
  },
  demoPricingNote: {
    en: 'Demo pricing preview — confirm final fees & shift terms at reception.',
    kn: 'ಡೆಮೊ ಶುಲ್ಕ ಮಾಹಿತಿ — ಅಂತಿಮ ಶುಲ್ಕ ಮತ್ತು ನಿಯಮಗಳನ್ನು ಜಿಮ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
  },
  trustStrip: [
    {
      id: 'no-online',
      en: 'No Online Payment Needed',
      kn: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ ಅಗತ್ಯವಿಲ್ಲ',
    },
    {
      id: 'shifts',
      en: 'Dual Shifts (5 AM–12 PM · 5 PM–10 PM)',
      kn: 'ಎರಡು ಶಿಫ್ಟ್‌ಗಳು (ಬೆ. 5–12 · ಸಂ. 5–10)',
    },
    {
      id: 'women',
      en: 'Separate Safe Zone for Women',
      kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗ',
    },
  ],
} as const;

export const JOIN_SLIP_COPY = {
  eyebrowForm: { en: 'RESERVE YOUR SLOT', kn: 'ನಿಮ್ಮ ಸ್ಲಾಟ್ ಕಾಯ್ದಿರಿಸಿ' },
  titleForm: { en: 'Paper Confirmation Slip', kn: 'ಪೇಪರ್ ದೃಢೀಕರಣ ಚೀಟಿ' },
  subtitleForm: {
    en: 'No online payment. Fill your details to generate a desk slip and send it directly on WhatsApp.',
    kn: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ ಇಲ್ಲ. ಕೌಂಟರ್ ಚೀಟಿ ಪಡೆಯಲು ಮತ್ತು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.',
  },
  planLabel: { en: 'Selected Plan', kn: 'ಆಯ್ಕೆ ಮಾಡಿದ ಯೋಜನೆ' },
  nameLabel: { en: 'Full Name', kn: 'ಪೂರ್ಣ ಹೆಸರು' },
  namePlaceholder: { en: 'e.g. Kiran Kumar', kn: 'ಉದಾ. ಕಿರಣ್ ಕುಮಾರ್' },
  phoneLabel: { en: 'Mobile Number (India)', kn: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
  phonePlaceholder: { en: '10-digit mobile number', kn: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
  shiftLabel: { en: 'Preferred Shift', kn: 'ಅನುಕೂಲಕರ ಶಿಫ್ಟ್' },
  shifts: {
    morning: { en: 'Morning: 5:00 AM – 12:00 PM', kn: 'ಬೆಳಗ್ಗೆ: 5:00 – 12:00' },
    evening: { en: 'Evening: 5:00 PM – 10:00 PM', kn: 'ಸಂಜೆ: 5:00 – 10:00' },
    flexible: { en: 'Flexible (Either Shift)', kn: 'ಯಾವುದಾದರೂ ಶಿಫ್ಟ್' },
  },
  goalLabel: { en: 'Primary Goal (Optional)', kn: 'ಪ್ರಮುಖ ಗುರಿ (ಐಚ್ಛಿಕ)' },
  goals: [
    { value: 'Weight Loss', en: 'Weight Loss', kn: 'ತೂಕ ಇಳಿಕೆ' },
    { value: 'Muscle Building', en: 'Muscle Building', kn: 'ಸ್ನಾಯು ಬೆಳವಣಿಗೆ' },
    { value: 'Strength & Stamina', en: 'Strength & Stamina', kn: 'ಶಕ್ತಿ ಮತ್ತು ಸ್ಟಾಮಿನಾ' },
    { value: 'General Fitness', en: 'General Fitness', kn: 'ಸಾಮಾನ್ಯ ಫಿಟ್‌ನೆಸ್' },
  ],
  ladiesLabel: {
    en: 'Interested in Separate Ladies Safe Zone',
    kn: 'ಮಹಿಳೆಯರ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗದಲ್ಲಿ ಆಸಕ್ತಿ ಇದೆ',
  },
  generateCta: {
    en: 'GENERATE CONFIRMATION SLIP',
    kn: 'ದೃಢೀಕರಣ ಚೀಟಿ ರಚಿಸಿ',
  },
  errors: {
    nameRequired: {
      en: 'Please enter your name (2–60 characters).',
      kn: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (2–60 ಅಕ್ಷರಗಳು).',
    },
    phoneInvalid: {
      en: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
      kn: '6–9ರಿಂದ ಆರಂಭವಾಗುವ ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    },
  },
  slip: {
    eyebrow: { en: 'DESK RESERVATION RECEIPT', kn: 'ಕೌಂಟರ್ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಚೀಟಿ' },
    statusBadge: { en: 'PENDING DESK CONFIRMATION', kn: 'ಕೌಂಟರ್ ದೃಢೀಕರಣ ಬಾಕಿ ಇದೆ' },
    refLabel: { en: 'Reference ID', kn: 'ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆ' },
    dateLabel: { en: 'Generated (IST)', kn: 'ದಿನಾಂಕ / ಸಮಯ' },
    memberLabel: { en: 'Member Name', kn: 'ಸದಸ್ಯರ ಹೆಸರು' },
    phoneLabel: { en: 'Phone', kn: 'ದೂರವಾಣಿ' },
    planLabel: { en: 'Plan & Fee', kn: 'ಯೋಜನೆ ಮತ್ತು ಶುಲ್ಕ' },
    shiftLabel: { en: 'Preferred Shift', kn: 'ಶಿಫ್ಟ್' },
    goalLabel: { en: 'Goal', kn: 'ಗುರಿ' },
    ladiesLabel: { en: 'Ladies Safe Zone', kn: 'ಮಹಿಳೆಯರ ವಿಭಾಗ' },
    yes: { en: 'Requested', kn: 'ಕೋರಲಾಗಿದೆ' },
    no: { en: 'Not requested', kn: 'ಇಲ್ಲ' },
    deskHint: {
      en: 'Show this slip or reference ID at the gym reception desk to complete registration & payment.',
      kn: 'ನೋಂದಣಿ ಮತ್ತು ಪಾವತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಈ ಚೀಟಿ ಅಥವಾ ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆಯನ್ನು ಜಿಮ್ ಕೌಂಟರ್‌ನಲ್ಲಿ ತೋರಿಸಿ.',
    },
    whatsappCta: { en: 'SEND ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ' },
    printCta: { en: 'PRINT / SAVE SLIP', kn: 'ಮುದ್ರಿಸಿ / ಉಳಿಸಿ' },
    copyCta: { en: 'COPY DETAILS', kn: 'ವಿವರ ಕಾಪಿ ಮಾಡಿ' },
    copiedCta: { en: 'COPIED', kn: 'ಕಾಪಿ ಆಗಿದೆ' },
    editDetails: { en: 'Edit Details', kn: 'ವಿವರ ಬದಲಿಸಿ' },
  },
  closeAria: { en: 'Close confirmation slip modal', kn: 'ದೃಢೀಕರಣ ಚೀಟಿ ವಿಂಡೋ ಮುಚ್ಚಿ' },
} as const;

export const BMI_COPY = {
  eyebrow: { en: 'FREE FITNESS CHECK', kn: 'ಉಚಿತ ಫಿಟ್‌ನೆಸ್ ಪರಿಶೀಲನೆ' },
  headlineTop: { en: 'FREE BMI', kn: 'ಉಚಿತ BMI' },
  headlineAccent: { en: 'CALCULATOR', kn: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್' },
  subtitle: {
    en: 'Check your Body Mass Index instantly in metric units and see a suggested R FITNESS training track to discuss with our coaches.',
    kn: 'ನಿಮ್ಮ ಎತ್ತರ ಮತ್ತು ತೂಕವನ್ನು ಬಳಸಿ ತಕ್ಷಣವೇ BMI ತಿಳಿಯಿರಿ ಮತ್ತು ನಮ್ಮ ತರಬೇತುದಾರರೊಂದಿಗೆ ಚರ್ಚಿಸಲು ಸೂಕ್ತ ತರಬೇತಿಯನ್ನು ನೋಡಿ.',
  },
  unitLabel: { en: 'Unit: Metric (cm / kg)', kn: 'ಮಾನ: ಮೆಟ್ರಿಕ್ (cm / kg)' },
  unitCm: { en: 'cm', kn: 'cm' },
  unitFtIn: { en: 'ft / in', kn: 'ft / in' },
  heightLabel: { en: 'Height', kn: 'ಎತ್ತರ' },
  weightLabel: { en: 'Weight', kn: 'ತೂಕ' },
  heightError: {
    en: 'Enter height between 100 and 250 cm.',
    kn: 'ಎತ್ತರವನ್ನು 100 ರಿಂದ 250 cm ಒಳಗೆ ನಮೂದಿಸಿ.',
  },
  heightFtInError: {
    en: 'Enter height between 3 ft 3 in and 8 ft 2 in.',
    kn: 'ಎತ್ತರವನ್ನು 3 ft 3 in ರಿಂದ 8 ft 2 in ಒಳಗೆ ನಮೂದಿಸಿ.',
  },
  weightError: {
    en: 'Enter weight between 25 and 250 kg.',
    kn: 'ತೂಕವನ್ನು 25 ರಿಂದ 250 kg ಒಳಗೆ ನಮೂದಿಸಿ.',
  },
  resultLabel: { en: 'Your BMI Score', kn: 'ನಿಮ್ಮ BMI ಅಂಕ' },
  suggestedLabel: { en: 'Suggested Track', kn: 'ಸೂಚಿಸಲಾದ ತರಬೇತಿ' },
  viewProgramCta: { en: 'VIEW SUGGESTED PROGRAM', kn: 'ಸೂಚಿತ ತರಬೇತಿ ನೋಡಿ' },
  whatsappCta: { en: 'ASK COACH ON WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ತರಬೇತುದಾರರನ್ನು ಕೇಳಿ' },
  disclaimer: {
    en: 'Approximate fitness screening guide only — not a medical diagnosis.',
    kn: 'ಇದು ಅಂದಾಜು ಫಿಟ್‌ನೆಸ್ ಮಾರ್ಗಸೂಚಿ ಮಾತ್ರ — ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
  },
  categories: {
    underweight: {
      label: { en: 'Underweight', kn: 'ಕಡಿಮೆ ತೂಕ' },
      range: '< 18.5',
      programId: 'muscle' as ProgramId,
      tip: {
        en: 'Focus on progressive strength training, clean muscle building, and balanced daily nutrition.',
        kn: 'ಹಂತ ಹಂತದ ಶಕ್ತಿ ತರಬೇತಿ, ಸ್ನಾಯು ಬೆಳವಣಿಗೆ ಮತ್ತು ಸಮತೋಲಿತ ಆಹಾರಕ್ಕೆ ಒತ್ತು ನೀಡಿ.',
      },
    },
    normal: {
      label: { en: 'Normal', kn: 'ಸಾಮಾನ್ಯ' },
      range: '18.5 – 24.9',
      programId: 'strength' as ProgramId,
      tip: {
        en: 'Great base to build functional strength, steady stamina, and long-term athletic tone.',
        kn: 'ದೇಹದ ಶಕ್ತಿ, ಸ್ಟಾಮಿನಾ ಮತ್ತು ಫಿಟ್‌ನೆಸ್ ಅನ್ನು ಇನ್ನಷ್ಟು ಉತ್ತಮಗೊಳಿಸಲು ಇದು ಒಳ್ಳೆಯ ಹಂತ.',
      },
    },
    overweight: {
      label: { en: 'Overweight', kn: 'ಹೆಚ್ಚು ತೂಕ' },
      range: '25.0 – 29.9',
      programId: 'weight-loss' as ProgramId,
      tip: {
        en: 'Blend guided resistance circuits with paced cardio for steady, energy-friendly fat loss.',
        kn: 'ಸ್ಥಿರ ಮತ್ತು ಆರೋಗ್ಯಕರ ತೂಕ ಇಳಿಕೆಗೆ ಸ್ಟ್ರೆಂತ್ ಸರ್ಕ್ಯೂಟ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ ತರಬೇತಿಯನ್ನು ಸೇರಿಸಿ.',
      },
    },
    obese: {
      label: { en: 'Obese', kn: 'ಅತಿಯಾದ ತೂಕ' },
      range: '≥ 30.0',
      programId: 'cardio' as ProgramId,
      tip: {
        en: 'Start gently with coach-guided cardio, low-impact conditioning, and joint-friendly movement habits.',
        kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಲಘು ಕಾರ್ಡಿಯೋ ಮತ್ತು ಕೀಲುಗಳಿಗೆ ಸುರಕ್ಷಿತವಾದ ಅಭ್ಯಾಸಗಳಿಂದ ಆರಂಭಿಸಿ.',
      },
    },
  },
} as const;

export interface TestimonialItem {
  id: string;
  authorLabel: LocalizedText;
  focusTag: LocalizedText;
  quote: LocalizedText;
}

export const TESTIMONIALS_COPY = {
  eyebrow: { en: 'MEMBER STORIES', kn: 'ಸದಸ್ಯರ ಅನುಭವಗಳು' },
  headlineTop: { en: 'TRUSTED IN', kn: 'ಹರಿಹರದ ವಿಶ್ವಾಸಾರ್ಹ' },
  headlineAccent: { en: 'HARIHAR', kn: 'ಫಿಟ್‌ನೆಸ್ ಕೇಂದ್ರ' },
  ratingPill: {
    en: '4.9★ · 900 Google Reviews',
    kn: '4.9★ · 900 ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳು',
  },
  sampleNote: {
    en: 'Sample layout — replace with verified Google reviews.',
    kn: 'ಮಾದರಿ ವಿನ್ಯಾಸ — ಪರಿಶೀಲಿಸಿದ ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳೊಂದಿಗೆ ನವೀಕರಿಸಿ.',
  },
  googleCta: {
    en: 'READ ALL 900 REVIEWS ON GOOGLE',
    kn: 'ಗೂಗಲ್‌ನಲ್ಲಿ ಎಲ್ಲಾ 900 ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ',
  },
} as const;

// Demo placeholder cards — replace with real copied Google review quotes & consented names before launch
export const TESTIMONIALS_DATA: readonly TestimonialItem[] = [
  {
    id: 'rev-1',
    authorLabel: { en: 'Harihar Member · Demo Slot 1', kn: 'ಹರಿಹರ ಸದಸ್ಯರು · ಮಾದರಿ 1' },
    focusTag: { en: 'Separate Ladies Safe Zone', kn: 'ಮಹಿಳೆಯರ ಸುರಕ್ಷಿತ ವಿಭಾಗ' },
    quote: {
      en: 'Having a separate safe workout area for women makes training here very comfortable and respectful across both shifts.',
      kn: 'ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವ್ಯಾಯಾಮ ವಿಭಾಗ ಇರುವುದರಿಂದ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಎರಡೂ ಶಿಫ್ಟ್‌ಗಳಲ್ಲಿ ಆರಾಮವಾಗಿ ವ್ಯಾಯಾಮ ಮಾಡಬಹುದು.',
    },
  },
  {
    id: 'rev-2',
    authorLabel: { en: 'Harihar Member · Demo Slot 2', kn: 'ಹರಿಹರ ಸದಸ್ಯರು · ಮಾದರಿ 2' },
    focusTag: { en: 'Strength & Equipment', kn: 'ಶಕ್ತಿ ಮತ್ತು ಉಪಕರಣಗಳು' },
    quote: {
      en: 'Well-maintained racks, dumbbells, and cardio machines right on PB Rd opposite SBI Bank — clean floor every day.',
      kn: 'ಪಿ.ಬಿ. ರಸ್ತೆಯ ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು ಉತ್ತಮವಾಗಿ ನಿರ್ವಹಿಸಲಾದ ರಾಕ್‌ಗಳು, ಡಂಬ್‌ಬೆಲ್ ಮತ್ತು ಕಾರ್ಡಿಯೋ ಉಪಕರಣಗಳಿರುವ ಸ್ವಚ್ಛ ಜಿಮ್.',
    },
  },
  {
    id: 'rev-3',
    authorLabel: { en: 'Harihar Member · Demo Slot 3', kn: 'ಹರಿಹರ ಸದಸ್ಯರು · ಮಾದರಿ 3' },
    focusTag: { en: 'Trainer Guidance', kn: 'ತರಬೇತುದಾರರ ಮಾರ್ಗದರ್ಶನ' },
    quote: {
      en: 'Supportive trainers help beginners with proper form and practical splits instead of rushing through workouts.',
      kn: 'ಹೊಸಬರಿಗೂ ಸರಿಯಾದ ತಂತ್ರ ಮತ್ತು ವ್ಯವಸ್ಥಿತ ವ್ಯಾಯಾಮ ಪಟ್ಟಿ ಹೇಳಿಕೊಡುವ ತರಬೇತುದಾರರ ಬೆಂಬಲ ತುಂಬಾ ಸಹಾಯಕವಾಗಿದೆ.',
    },
  },
  {
    id: 'rev-4',
    authorLabel: { en: 'Harihar Member · Demo Slot 4', kn: 'ಹರಿಹರ ಸದಸ್ಯರು · ಮಾದರಿ 4' },
    focusTag: { en: 'Dual Daily Shifts', kn: 'ಎರಡು ಶಿಫ್ಟ್‌ಗಳು' },
    quote: {
      en: 'Morning 5 AM to 12 PM and evening 5 PM to 10 PM shifts fit work and college schedules without any stress.',
      kn: 'ಬೆ. 5 ರಿಂದ 12 ಮತ್ತು ಸಂ. 5 ರಿಂದ ರಾ. 10ರ ಶಿಫ್ಟ್‌ಗಳು ಕೆಲಸ ಮತ್ತು ಕಾಲೇಜು ವೇಳಾಪಟ್ಟಿಗೆ ಸುಲಭವಾಗಿ ಹೊಂದಿಕೊಳ್ಳುತ್ತವೆ.',
    },
  },
];

export const CONTACT_COPY = {
  eyebrow: { en: 'VISIT R FITNESS', kn: 'ಭೇಟಿ ನೀಡಿ' },
  headlineTop: { en: 'CONTACT &', kn: 'ಸಂಪರ್ಕ ಮತ್ತು' },
  headlineAccent: { en: 'LOCATION', kn: 'ವಿಳಾಸ' },
  subtitle: {
    en: 'Drop by during either daily shift on PB Rd, Opp. SBI Bank, Harihar — or send a quick message straight to WhatsApp.',
    kn: 'ಹರಿಹರದ ಪಿ.ಬಿ. ರಸ್ತೆ, ಎಸ್.ಬಿ.ಐ ಬ್ಯಾಂಕ್ ಎದುರು ಇರುವ ಜಿಮ್‌ಗೆ ಭೇಟಿ ನೀಡಿ — ಅಥವಾ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
  },
  addressLabel: { en: 'Address', kn: 'ವಿಳಾಸ' },
  timingsLabel: { en: 'Shift Timings', kn: 'ಶಿಫ್ಟ್ ಸಮಯ' },
  phoneLabel: { en: 'Phone / WhatsApp', kn: 'ದೂರವಾಣಿ / ವಾಟ್ಸಾಪ್' },
  directionsCta: { en: 'GET DIRECTIONS', kn: 'ಮಾರ್ಗ ನೋಡಿ' },
  whatsappDirectCta: { en: 'WHATSAPP US', kn: 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ' },
  openMapsFallback: { en: 'Open in Google Maps', kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ' },
  form: {
    title: { en: 'Quick Message via WhatsApp', kn: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ತ್ವರಿತ ಸಂದೇಶ' },
    nameLabel: { en: 'Your Name', kn: 'ನಿಮ್ಮ ಹೆಸರು' },
    namePlaceholder: { en: 'Enter your name', kn: 'ನಿಮ್ಮ ಹೆಸರು ನಮೂದಿಸಿ' },
    phoneLabel: { en: 'Mobile Number', kn: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
    phonePlaceholder: { en: '10-digit number', kn: '10 ಅಂಕಿಯ ಸಂಖ್ಯೆ' },
    shiftLabel: { en: 'Preferred Shift', kn: 'ಅನುಕೂಲಕರ ಶಿಫ್ಟ್' },
    messageLabel: { en: 'Short Message', kn: 'ಸಣ್ಣ ಸಂದೇಶ' },
    messagePlaceholder: {
      en: 'Ask about membership, PT, or separate ladies safe zone...',
      kn: 'ಸದಸ್ಯತ್ವ, ವೈಯಕ್ತಿಕ ತರಬೇತಿ ಅಥವಾ ಮಹಿಳೆಯರ ವಿಭಾಗದ ಬಗ್ಗೆ ಕೇಳಿ...',
    },
    submitCta: { en: 'SEND VIA WHATSAPP', kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ' },
    nameError: {
      en: 'Please enter your name (2–60 characters).',
      kn: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (2–60 ಅಕ್ಷರಗಳು).',
    },
    phoneError: {
      en: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
      kn: '6–9ರಿಂದ ಆರಂಭವಾಗುವ ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
    },
  },
  // Owner can later replace with exact `https://www.google.com/maps/embed?pb=...` URL from Google Maps (Share -> Embed a map)
  mapEmbedUrl:
    'https://maps.google.com/maps?q=R%20FITNESS%20Gym%20Harihar%20Karnataka%20577601&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const FOOTER_COPY = {
  tagline: {
    en: 'Strength. Discipline. Transformation. Harihar’s 4.9★ rated fitness destination with dual shifts and a separate safe workout area for women.',
    kn: 'ಶಕ್ತಿ. ಶಿಸ್ತು. ಪರಿವರ್ತನೆ. ಎರಡು ಶಿಫ್ಟ್‌ಗಳು ಮತ್ತು ಮಹಿಳೆಯರಿಗಾಗಿ ಪ್ರತ್ಯೇಕ ಸುರಕ್ಷಿತ ವಿಭಾಗ ಹೊಂದಿರುವ ಹರಿಹರದ 4.9★ ರೇಟಿಂಗ್ ಜಿಮ್.',
  },
  quickLinksTitle: { en: 'Quick Links', kn: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು' },
  bmiLink: { en: 'BMI Calculator', kn: 'BMI ಕ್ಯಾಲ್ಕುಲೇಟರ್' },
  hoursTitle: { en: 'Hours & Contact', kn: 'ಸಮಯ ಮತ್ತು ಸಂಪರ್ಕ' },
  copyright: {
    en: '© 2026 R FITNESS, Harihar. All rights reserved.',
    kn: '© 2026 ಆರ್ ಫಿಟ್‌ನೆಸ್, ಹರಿಹರ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
  },
  ownerDemoLink: {
    en: 'Owner Demo View',
    kn: 'ಓನರ್ ಡೆಮೊ ವೀಕ್ಷಣೆ',
  },
} as const;

export const WHATSAPP_FAB_COPY = {
  aria: {
    en: 'Chat with R FITNESS Harihar on WhatsApp',
    kn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ ಜೊತೆ ಮಾತನಾಡಿ',
  },
  label: { en: 'WhatsApp', kn: 'ವಾಟ್ಸಾಪ್' },
  message: {
    en: 'Hello R FITNESS Harihar! I would like to know about memberships, shift timings, and visiting the gym.',
    kn: 'ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ಸದಸ್ಯತ್ವ, ಶಿಫ್ಟ್ ಸಮಯ ಮತ್ತು ಜಿಮ್ ಭೇಟಿಯ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕು.',
  },
} as const;

export const OWNER_COPY = {
  bannerTitle: { en: 'DEMO PREVIEW MODE', kn: 'ಡೆಮೊ ಪೂರ್ವವೀಕ್ಷಣೆ' },
  bannerText: {
    en: 'DEMO PREVIEW MODE — Data is stored only in this browser (localStorage). Live multi-device owner login & database sync are available as an optional Phase 2 upgrade.',
    kn: 'ಡೆಮೊ ಪೂರ್ವವೀಕ್ಷಣೆ — ಡೇಟಾ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ (localStorage) ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ. ಲೈವ್ ಮಲ್ಟಿ-ಡಿವೈಸ್ ಓನರ್ ಲಾಗಿನ್ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸಿಂಕ್ ಹಂತ 2ರಲ್ಲಿ ಲಭ್ಯ.',
  },
  topbarTitle: { en: 'Owner Demo View', kn: 'ಓನರ್ ಡೆಮೊ ವೀಕ್ಷಣೆ' },
  backBtn: { en: 'Back to Website', kn: 'ವೆಬ್‌ಸೈಟ್‌ಗೆ ಹಿಂತಿರುಗಿ' },
  kpis: {
    total: { en: 'Total Enquiries', kn: 'ಒಟ್ಟು ವಿಚಾರಣೆಗಳು' },
    pending: { en: 'Pending Desk', kn: 'ಕೌಂಟರ್ ಬಾಕಿ' },
    confirmed: { en: 'Confirmed', kn: 'ದೃಢೀಕೃತ' },
    ladies: { en: 'Ladies Safe Zone', kn: 'ಮಹಿಳೆಯರ ವಿಭಾಗ' },
  },
  controls: {
    searchPlaceholder: {
      en: 'Search name, phone, or RF-XXXXXX...',
      kn: 'ಹೆಸರು, ಫೋನ್ ಅಥವಾ RF-XXXXXX ಹುಡುಕಿ...',
    },
    all: { en: 'All', kn: 'ಎಲ್ಲಾ' },
    pending: { en: 'Pending Desk', kn: 'ಬಾಕಿ' },
    confirmed: { en: 'Confirmed', kn: 'ದೃಢೀಕೃತ' },
    cancelled: { en: 'Cancelled', kn: 'ರದ್ದು' },
    seedSample: { en: 'Load Sample Demo Data', kn: 'ಮಾದರಿ ಡೇಟಾ ಲೋಡ್ ಮಾಡಿ' },
    exportCsv: { en: 'Export CSV', kn: 'CSV ಡೌನ್‌ಲೋಡ್' },
    clearAll: { en: 'Clear All', kn: 'ಎಲ್ಲಾ ಅಳಿಸಿ' },
    confirmClear: { en: 'Confirm Clear', kn: 'ಅಳಿಸಲು ದೃಢೀಕರಿಸಿ' },
    cancel: { en: 'Cancel', kn: 'ರದ್ದುಗೊಳಿಸಿ' },
  },
  table: {
    ref: { en: 'Ref ID', kn: 'ರೆಫರೆನ್ಸ್' },
    member: { en: 'Member', kn: 'ಸದಸ್ಯರು' },
    plan: { en: 'Plan', kn: 'ಯೋಜನೆ' },
    shift: { en: 'Shift', kn: 'ಶಿಫ್ಟ್' },
    ladies: { en: 'Ladies Zone', kn: 'ಮಹಿಳೆಯರ ವಿಭಾಗ' },
    created: { en: 'Time (IST)', kn: 'ಸಮಯ (IST)' },
    status: { en: 'Status', kn: 'ಸ್ಥಿತಿ' },
    actions: { en: 'Actions', kn: 'ಕ್ರಿಯೆಗಳು' },
    yes: { en: 'Yes', kn: 'ಹೌದು' },
    no: { en: 'No', kn: 'ಇಲ್ಲ' },
    confirmBtn: { en: 'Confirm', kn: 'ದೃಢೀಕರಿಸಿ' },
    pendingBtn: { en: 'Pending', kn: 'ಬಾಕಿ' },
    cancelBtn: { en: 'Cancel', kn: 'ರದ್ದು' },
    deleteBtn: { en: 'Delete', kn: 'ಅಳಿಸಿ' },
    confirmDeleteBtn: { en: 'Confirm Delete', kn: 'ಖಚಿತವಾಗಿ ಅಳಿಸಿ' },
    whatsappBtn: { en: 'WhatsApp', kn: 'ವಾಟ್ಸಾಪ್' },
  },
  empty: {
    title: { en: 'No Enquiries Yet', kn: 'ಇನ್ನೂ ಯಾವುದೇ ವಿಚಾರಣೆಗಳಿಲ್ಲ' },
    body: {
      en: 'Submit a Paper Confirmation Slip from the Membership section on the website, or load sample enquiries below to test the owner dashboard.',
      kn: 'ವೆಬ್‌ಸೈಟ್‌ನ ಸದಸ್ಯತ್ವ ವಿಭಾಗದಿಂದ ಪೇಪರ್ ಚೀಟಿಯನ್ನು ಸಲ್ಲಿಸಿ, ಅಥವಾ ಈ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪರೀಕ್ಷಿಸಲು ಕೆಳಗಿನ ಮಾದರಿ ಡೇಟಾವನ್ನು ಲೋಡ್ ಮಾಡಿ.',
    },
    noMatch: {
      en: 'No enquiries match your current search or filter.',
      kn: 'ನಿಮ್ಮ ಹುಡುಕಾಟ ಅಥವಾ ಫಿಲ್ಟರ್‌ಗೆ ಹೊಂದುವ ವಿಚಾರಣೆಗಳಿಲ್ಲ.',
    },
    goMembership: { en: 'Go to Membership', kn: 'ಸದಸ್ಯತ್ವಕ್ಕೆ ಹೋಗಿ' },
  },
} as const;
