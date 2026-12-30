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
   * Optional brand logo PNG (transparent background preferred).
   * If missing or unreadable, Header automatically falls back to the
   * crisp bold italic gold "R" + white "FITNESS" wordmark.
   */
  gymLogo: '/images/logo.png',

  /** Hero background — muscular athlete lifting heavy dumbbells */
  heroAthlete: '/images/hero-athlete.jpg',

  /** Secondary hero slide visual (women's safe zone) */
  ladiesZone: '/images/ladies-zone.jpg',

  /** About section — dark modern gym floor, racks & dumbbells */
  aboutGym: '/images/about-gym.jpg',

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
 * Configurable focal framing for the hero image so the athlete's face,
 * physique, and dumbbells stay cleanly framed across devices.
 * Adjust these percentages if replacing `public/images/hero-athlete.jpg`.
 */
export const HERO_OBJECT_POSITION = {
  mobile: '58% 16%',
  desktop: '68% 18%',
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
