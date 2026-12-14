export const IMAGE_REGISTRY = {
  MAIN_LOGO: '/images/main-logo.png',
  FOOTER_LOGO: '/images/footer-logo.png',
  BADGE_LOGO: '/images/badge-logo.png',
  FAVICON: '/images/favicon.png',
  HERO_SLIDER_1: '/images/hero-slider-1.avif',
  HERO_SLIDER_2: '/images/hero-slider-2.avif',
  HERO_SLIDER_3: '/images/hero-slider-3.avif',
  HERO_SLIDER_4: '/images/hero-slider-4.avif',
  HERO_SLIDER_5: '/images/hero-slider-5.avif',
  HERO_SLIDER_6: '/images/hero-slider-6.avif',
  BIKE_RIDE: '/images/bike.gif',
} as const;

export type ImageRegistry = typeof IMAGE_REGISTRY;
