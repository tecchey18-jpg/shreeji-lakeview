/* ============================================
   Vendor GSAP Loader
   ============================================
   Loads GSAP + ScrollTrigger from CDN.
   Falls back gracefully if CDN fails.
   ============================================ */

/**
 * Load a script dynamically
 * @param {string} src - Script URL
 * @returns {Promise<void>}
 */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false; // Maintain order
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

/**
 * Initialize GSAP and ScrollTrigger
 * @returns {Promise<boolean>} Whether GSAP loaded successfully
 */
export async function initVendorGSAP() {
  try {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js');
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js');
    return true;
  } catch (err) {
    console.warn('GSAP CDN failed. Falling back to CSS-only experience.', err);
    return false;
  }
}
