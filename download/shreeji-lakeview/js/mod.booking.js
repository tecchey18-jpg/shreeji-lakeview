/* ============================================
   Booking Module — WhatsApp & Gmail Booking Flows
   ============================================
   Edit WHATSAPP_NUMBER and EMAIL in core.config.js
   ============================================ */

import { SITE } from './core.config.js';

/**
 * Build a WhatsApp booking URL with prefilled message
 * @param {Object} formData - Form data object
 * @returns {string} WhatsApp URL
 */
export function buildWhatsAppURL(formData) {
  const message = buildBookingMessage(formData);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Build a mailto link for Gmail booking
 * @param {Object} formData - Form data object
 * @returns {string} mailto URL
 */
export function buildMailtoURL(formData) {
  const subject = encodeURIComponent(`Booking Inquiry — ${SITE.HOTEL_NAME}`);
  const body = encodeURIComponent(buildBookingMessage(formData));
  return `mailto:${SITE.EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Build the booking message text
 * @param {Object} data - Form data
 * @returns {string}
 */
function buildBookingMessage(data) {
  const lines = [
    `*Booking Inquiry — ${SITE.HOTEL_NAME}*`,
    ``,
    `Name: ${data.name || 'Not provided'}`,
    `Phone: ${data.phone || 'Not provided'}`,
    `Check-in: ${data.checkin || 'Not specified'}`,
    `Check-out: ${data.checkout || 'Not specified'}`,
    `Room Type: ${data.roomType || 'Not specified'}`,
    `Guests: ${data.guests || 'Not specified'}`,
    ``,
    `Please confirm availability and share booking details. Thank you!`
  ];
  return lines.join('\n');
}

/**
 * Open WhatsApp booking with form data
 * @param {Object} formData - Form data object
 */
export function openWhatsAppBooking(formData) {
  const url = buildWhatsAppURL(formData);
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Open Gmail booking with form data
 * @param {Object} formData - Form data object
 */
export function openGmailBooking(formData) {
  const url = buildMailtoURL(formData);
  window.location.href = url;
}

/**
 * Collect form data from a booking form element
 * @param {HTMLFormElement} formEl - The form element
 * @returns {Object} Collected form data
 */
export function collectFormData(formEl) {
  const data = {};
  const fields = ['name', 'phone', 'checkin', 'checkout', 'roomType', 'guests'];

  fields.forEach(field => {
    const input = formEl.querySelector(`[name="${field}"]`);
    if (input) {
      data[field] = input.value.trim();
    }
  });

  return data;
}

/**
 * Validate form data
 * @param {Object} data - Form data
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validateFormData(data) {
  const errors = [];

  if (!data.name || data.name.length < 2) {
    errors.push('Please enter your name');
  }

  if (!data.checkin) {
    errors.push('Please select a check-in date');
  }

  if (!data.checkout) {
    errors.push('Please select a check-out date');
  }

  if (data.checkin && data.checkout && data.checkin >= data.checkout) {
    errors.push('Check-out must be after check-in');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Initialize booking form handlers
 * @param {string} formSelector - CSS selector for booking forms
 */
export function initBookingForms(formSelector = '.blk-form') {
  const forms = document.querySelectorAll(formSelector);

  forms.forEach(form => {
    const whatsappBtn = form.querySelector('[data-booking="whatsapp"]');
    const gmailBtn = form.querySelector('[data-booking="gmail"]');

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const data = collectFormData(form);
        const validation = validateFormData(data);

        if (!validation.valid) {
          alert(validation.errors.join('\n'));
          return;
        }

        openWhatsAppBooking(data);
      });
    }

    if (gmailBtn) {
      gmailBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const data = collectFormData(form);
        const validation = validateFormData(data);

        if (!validation.valid) {
          alert(validation.errors.join('\n'));
          return;
        }

        openGmailBooking(data);
      });
    }
  });
}
