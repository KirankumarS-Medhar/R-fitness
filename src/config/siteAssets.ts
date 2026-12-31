/**
 * R FITNESS — Centralized Image & Framing Configuration
 * ------------------------------------------------------------------
 * AUTO-REPLACE GUIDE:
 * To replace any photo with the gym owner's real photography, simply
 * drop your new compressed image into `public/images/` using the
 * EXACT same filename listed below. No component edits are required;
 * the site updates automatically on refresh/rebuild.
 *
 * Recommended targets: JPEG/WebP under ~160 KB each for fast loading
 * on mobile networks across Harihar.
 */

export const SITE_ASSETS = {
  /**
   * Exact brand logo PNG on solid pure white #FFFFFF background
   * (preserve white background — do NOT strip/blend, or jet-black crest details vanish on #08080A).
   * If missing or unreadable, Header/Footer fall back to the sharp bold italic wordmark.
   */
  gymLogo: '/images/logo.png',

  /** Dedicated desktop 16:9 & zero-cutoff mobile hero slides */
  heroSlide1: '/images/hero-slide-1.jpg',
  heroSlide1Mobile: '/images/hero-slide-1-mobile.jpg',
  heroSlide2: '/images/hero-slide-2.jpg',
  heroSlide2Mobile: '/images/hero-slide-2-mobile.jpg',
  heroSlide3: '/images/hero-slide-3.jpg',
  heroSlide3Mobile: '/images/hero-slide-3-mobile.jpg',

  /**
   * Lower-section visuals aligned with the crisp brand hero photography.
   * (Old `about-gym.jpg` & `ladies-zone.jpg` files remain untouched on disk if ever needed.)
   */
  heroAthlete: '/images/hero-athlete.jpg',
  ladiesZone: '/images/hero-slide-2-mobile.jpg',
  aboutGym: '/images/hero-slide-3-mobile.jpg',

  /** Five core Fitness Programs */
  programStrength: '/images/program-strength.jpg',
  programPersonal: '/images/program-personal.jpg',
  programWeightLoss: '/images/program-weightloss.jpg',
  programMuscle: '/images/program-muscle.jpg',
  programCardio: '/images/program-cardio.jpg',

  /**
   * Step 3 — Expert Trainer portraits (demo placeholders).
   * Drop real R FITNESS coach portraits into `public/images/` using
   * the exact same filenames below to auto-update cards and modals.
   */
  trainerHead: '/images/trainer-head.jpg',
  trainerPersonal: '/images/trainer-personal.jpg',
  trainerLadies: '/images/trainer-ladies.jpg',

  /**
   * Step 3 — Before / After Transformation previews (sample demo images).
   * Replace with real consented R FITNESS member photos using the
   * exact same filenames below — zero component edits required.
   */
  transform1Before: '/images/transform-1-before.jpg',
  transform1After: '/images/transform-1-after.jpg',
  transform2Before: '/images/transform-2-before.jpg',
  transform2After: '/images/transform-2-after.jpg',
} as const;

/**
 * Per-slide responsive framing config for the zero-cutoff hero banner.
 * Desktop uses full 16:9 images with dark negative space built in on the left;
 * Mobile uses smart-cropped `-mobile.jpg` assets matching their natural aspect ratio.
 */
export const HERO_SLIDE_ASSETS = {
  '01': {
    desktopImage: SITE_ASSETS.heroSlide1,
    mobileImage: SITE_ASSETS.heroSlide1Mobile,
    desktopObjectPosition: 'right center',
    mobileObjectPosition: 'center center',
    mobileAspect: '1100 / 945',
  },
  '02': {
    desktopImage: SITE_ASSETS.heroSlide2,
    mobileImage: SITE_ASSETS.heroSlide2Mobile,
    desktopObjectPosition: 'right center',
    mobileObjectPosition: 'center center',
    mobileAspect: '1100 / 869',
  },
  '03': {
    desktopImage: SITE_ASSETS.heroSlide3,
    mobileImage: SITE_ASSETS.heroSlide3Mobile,
    desktopObjectPosition: 'right center',
    mobileObjectPosition: 'center center',
    mobileAspect: '1100 / 848',
  },
} as const;

/**
 * Configurable portrait framing for coach cards & modals so heads/faces
 * remain cleanly visible when swapping real coach photography.
 */
export const TRAINER_OBJECT_POSITION = {
  head: 'center 18%',
  personal: 'center 15%',
  ladies: 'center 16%',
} as const;

/**
 * Configurable framing for Before/After comparison images.
 */
export const TRANSFORM_OBJECT_POSITION = {
  transform1Before: 'center 22%',
  transform1After: 'center 20%',
  transform2Before: 'center 28%',
  transform2After: 'center 18%',
} as const;

export const PROGRAM_IMAGES = {
  strength: SITE_ASSETS.programStrength,
  personal: SITE_ASSETS.programPersonal,
  'weight-loss': SITE_ASSETS.programWeightLoss,
  muscle: SITE_ASSETS.programMuscle,
  cardio: SITE_ASSETS.programCardio,
} as const;
