/* ============================================
   Main Application Entry Point
   ============================================
   Orchestrates all modules on page load.
   ============================================ */

import { SITE } from './core.config.js';
import { domReady, qs, qsa, throttle } from './core.dom.js';
import { initBookingForms } from './mod.booking.js';
import { initVendorGSAP } from './vendor.gsap.js';

/**
 * Initialize sticky navigation
 */
function initNav() {
  const nav = qs('.nav--sticky');
  if (!nav) return;

  const hamburger = qs('.nav--sticky__hamburger');
  const mobileMenu = qs('.nav--sticky__mobile');
  const scrollThreshold = 80;

  // Scroll behavior — transparent → solid
  const onScroll = throttle(() => {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('nav--sticky--solid');
      nav.classList.remove('nav--sticky--transparent');
    } else {
      nav.classList.remove('nav--sticky--solid');
      nav.classList.add('nav--sticky--transparent');
    }
  }, 50);

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Initial check

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('nav--sticky__hamburger--open');
      mobileMenu.classList.toggle('nav--sticky__mobile--open');
      document.body.style.overflow = mobileMenu.classList.contains('nav--sticky__mobile--open')
        ? 'hidden'
        : '';
    });

    // Close menu on link click
    qsa('.nav--sticky__mobile-link', mobileMenu).forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('nav--sticky__hamburger--open');
        mobileMenu.classList.remove('nav--sticky__mobile--open');
        document.body.style.overflow = '';
      });
    });
  }

  // Set active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  qsa('.nav--sticky__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('nav--sticky__link--active');
    }
  });
}

/**
 * Initialize floating WhatsApp button
 */
function initWhatsApp() {
  const btn = qs('.blk-whatsapp');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const message = encodeURIComponent(
      `Hello! I'd like to inquire about booking at ${SITE.HOTEL_NAME}. Could you please share availability and rates?`
    );
    window.open(`https://wa.me/${SITE.WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer');
  });
}

/**
 * Initialize gallery lightbox
 */
function initLightbox() {
  const lightbox = qs('.blk-lightbox');
  if (!lightbox) return;

  const lightboxImg = qs('.blk-lightbox__img', lightbox);
  const closeBtn = qs('.blk-lightbox__close', lightbox);

  // Open lightbox on gallery item click
  qsa('.blk-gallery__item, .blk-gallery-preview__item').forEach(item => {
    item.addEventListener('click', () => {
      const img = qs('img', item);
      if (img && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('blk-lightbox--active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close lightbox
  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('blk-lightbox--active');
    document.body.style.overflow = '';
  }
}

/**
 * Initialize page based on current page type
 */
async function initPage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Load GSAP
  const gsapLoaded = await initVendorGSAP();

  // Initialize common features
  initNav();
  initWhatsApp();
  initBookingForms();
  initLightbox();

  // Load page-specific animations
  if (gsapLoaded) {
    const { initHomeAnimations, initPageAnimations } = await import('./mod.animations.js');

    if (currentPage === 'index.html' || currentPage === '') {
      initHomeAnimations();
    } else {
      initPageAnimations();
    }
  }

  // Fallback: ensure elements are visible if GSAP fails
  if (!gsapLoaded) {
    document.querySelectorAll('[style*="opacity: 0"]').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }
}

/**
 * Bootstrap the application
 */
domReady().then(initPage);
