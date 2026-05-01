/* ============================================
   Animations Module — GSAP + ScrollTrigger
   ============================================
   Handles all scroll-based and entrance animations.
   Requires GSAP + ScrollTrigger loaded globally.
   ============================================ */

import { qs, qsa } from './core.dom.js';

/** Default easing matching PRD spec */
const EASE = 'power2.out';
const STAGGER = 0.1;

/**
 * Register ScrollTrigger plugin (call once on init)
 */
export function registerGSAP() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    return true;
  }
  console.warn('GSAP or ScrollTrigger not loaded. Animations disabled.');
  return false;
}

/**
 * Hero entrance animation
 * @param {string} selector - Hero content selector
 */
export function animateHero(selector = '.blk-hero__content') {
  const hero = qs(selector);
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: EASE } });

  tl.to('.blk-hero__tag', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    delay: 0.3
  })
  .to('.blk-hero__title', {
    opacity: 1,
    y: 0,
    duration: 1,
  }, '-=0.5')
  .to('.blk-hero__subtitle', {
    opacity: 1,
    y: 0,
    duration: 0.8,
  }, '-=0.6')
  .to('.blk-hero__actions', {
    opacity: 1,
    y: 0,
    duration: 0.8,
  }, '-=0.5');

  return tl;
}

/**
 * Page hero animation (sub-pages)
 * @param {string} selector - Page hero content selector
 */
export function animatePageHero(selector = '.blk-page-hero__content') {
  const content = qs(selector);
  if (!content) return;

  gsap.from(`${selector} .blk-page-hero__label`, {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: EASE,
    delay: 0.2
  });

  gsap.from(`${selector} .blk-page-hero__title`, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: EASE,
    delay: 0.4
  });
}

/**
 * Reveal section elements on scroll
 * @param {string} selector - Elements to reveal
 * @param {Object} options - gsap options
 */
export function revealOnScroll(selector, options = {}) {
  const elements = qsa(selector);
  if (!elements.length) return;

  const defaults = {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: EASE,
    stagger: STAGGER,
    scrollTrigger: {
      trigger: elements[0].closest('section') || elements[0],
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  };

  gsap.from(elements, { ...defaults, ...options });
}

/**
 * Reveal section header (label + heading + subtext)
 * @param {string} sectionSelector - Section block selector
 */
export function revealSectionHeader(sectionSelector) {
  const section = qs(sectionSelector);
  if (!section) return;

  const parts = [
    qs(`${sectionSelector} .blk-section-header__label`),
    qs(`${sectionSelector} .blk-section-header__heading`),
    qs(`${sectionSelector} .blk-section-header__subtext`)
  ].filter(Boolean);

  if (!parts.length) return;

  gsap.from(parts, {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: EASE,
    stagger: 0.08,
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
}

/**
 * Reveal room cards with stagger
 * @param {string} selector - Room cards selector
 */
export function revealRoomCards(selector = '.card--room') {
  const cards = qsa(selector);
  if (!cards.length) return;

  gsap.from(cards, {
    opacity: 0,
    y: 50,
    duration: 0.7,
    ease: EASE,
    stagger: 0.12,
    scrollTrigger: {
      trigger: cards[0].closest('.blk-rooms__grid') || cards[0],
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
}

/**
 * Parallax effect for background images
 * @param {string} selector - Background image selector
 * @param {Object} options - { from: -10, to: 10 }
 */
export function parallax(selector, options = {}) {
  const el = qs(selector);
  if (!el) return;

  const from = options.from ?? -10;
  const to = options.to ?? 10;

  gsap.fromTo(el,
    { yPercent: from },
    {
      yPercent: to,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('section') || el.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    }
  );
}

/**
 * Reveal gallery items
 * @param {string} selector - Gallery items selector
 */
export function revealGallery(selector = '.blk-gallery__item, .blk-gallery-preview__item') {
  const items = qsa(selector);
  if (!items.length) return;

  gsap.from(items, {
    opacity: 0,
    scale: 0.9,
    duration: 0.6,
    ease: EASE,
    stagger: 0.06,
    scrollTrigger: {
      trigger: items[0].parentElement,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
}

/**
 * Reveal testimonial cards
 * @param {string} selector - Testimonial items selector
 */
export function revealTestimonials(selector = '.blk-testimonials__item') {
  const items = qsa(selector);
  if (!items.length) return;

  gsap.from(items, {
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: EASE,
    stagger: 0.1,
    scrollTrigger: {
      trigger: items[0].closest('.blk-testimonials__list') || items[0],
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
}

/**
 * Reveal booking CTA section
 * @param {string} selector - CTA block selector
 */
export function revealBookingCTA(selector = '.blk-booking-cta') {
  const block = qs(selector);
  if (!block) return;

  const children = [
    qs(`${selector}__label`),
    qs(`${selector}__heading`),
    qs(`${selector}__body`),
    qs(`${selector}__actions`)
  ].filter(Boolean);

  gsap.from(children, {
    opacity: 0,
    y: 30,
    duration: 0.7,
    ease: EASE,
    stagger: 0.1,
    scrollTrigger: {
      trigger: block,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
}

/**
 * Generic fade-in-up for any elements
 * @param {string} selector - CSS selector
 * @param {Object} overrides - GSAP overrides
 */
export function fadeInUp(selector, overrides = {}) {
  const els = qsa(selector);
  if (!els.length) return;

  gsap.from(els, {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: EASE,
    stagger: 0.08,
    scrollTrigger: {
      trigger: els[0],
      start: 'top 85%',
      toggleActions: 'play none none none'
    },
    ...overrides
  });
}

/**
 * Initialize all home page animations
 */
export function initHomeAnimations() {
  if (!registerGSAP()) return;

  // Hero entrance
  animateHero();

  // Value proposition
  revealOnScroll('.blk-value__label');
  revealOnScroll('.blk-value__heading');
  revealOnScroll('.blk-value__body');
  revealOnScroll('.blk-value__feature');

  // Rooms
  revealSectionHeader('.blk-rooms__header');
  revealRoomCards();

  // Lake experience parallax
  parallax('.blk-experience__bg', { from: -10, to: 10 });
  revealOnScroll('.blk-experience__label');
  revealOnScroll('.blk-experience__heading');
  revealOnScroll('.blk-experience__body');

  // Gallery preview
  revealGallery('.blk-gallery-preview__item');

  // Testimonials
  revealTestimonials();

  // Booking CTA
  revealBookingCTA();
}

/**
 * Initialize animations for sub-pages
 */
export function initPageAnimations() {
  if (!registerGSAP()) return;

  // Page hero
  animatePageHero();

  // Generic reveal for content blocks
  fadeInUp('.blk-content-section');
  fadeInUp('.card--room');
  fadeInUp('.blk-gallery__item');
  fadeInUp('.blk-about__text');
  fadeInUp('.blk-about__stat');
  fadeInUp('.blk-contact__info-item');
}
