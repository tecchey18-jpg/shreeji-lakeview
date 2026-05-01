# SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL
### Premium Website — Production Ready

> *Stillness by the Lake*

---

## A. File Structure

```
/shreeji-lakeview
├── index.html                  # Home page (hero, rooms, lake, gallery, testimonials, booking)
├── rooms.html                  # Rooms listing with detailed descriptions & booking form
├── experience.html             # Lake experience, dining, culture, wellness sections
├── gallery.html                # Full image gallery with lightbox
├── about.html                  # Story, values, stats
├── contact.html                # Contact info + booking form + map placeholder
│
├── /css
│   ├── core.base.css           # Reset, CSS variables, typography, scrollbar, utilities
│   ├── core.layout.css         # Container, grid, section spacing, flex utilities
│   ├── comp.button.css         # All button variants (primary, secondary, dark, light, whatsapp)
│   ├── comp.card.room.css      # Room card component with hover effects
│   ├── comp.nav.sticky.css     # Sticky navbar, mobile menu, hamburger
│   ├── comp.section.css        # Section headers, page hero, gallery grid, booking form, lightbox
│   └── page.home.css           # Home-specific blocks (hero, value, rooms, experience, gallery preview, testimonials, booking CTA, footer, WhatsApp FAB)
│
├── /js
│   ├── app.js                  # Main entry point — initializes all modules
│   ├── core.config.js          # **EDITABLE TOKENS** — hotel name, phone, email, rooms, testimonials
│   ├── core.dom.js             # DOM utility functions (qs, qsa, createElement, throttle, debounce)
│   ├── mod.booking.js          # WhatsApp & Gmail booking logic
│   ├── mod.animations.js       # GSAP + ScrollTrigger animation functions
│   └── vendor.gsap.js          # GSAP CDN loader with fallback
│
├── /assets
│   ├── /img
│   │   ├── hero-fallback.jpg   # Hero section background (also poster for video)
│   │   ├── lake-parallax.jpg   # Lake experience parallax background
│   │   ├── rooms-hero.jpg      # Rooms page hero background
│   │   ├── experience-hero.jpg # Experience page hero background
│   │   ├── gallery-hero.jpg    # Gallery page hero background
│   │   ├── about-hero.jpg      # About page hero background
│   │   ├── contact-hero.jpg    # Contact page hero background
│   │   ├── /rooms
│   │   │   ├── deluxe.jpg      # Deluxe room image
│   │   │   ├── suite.jpg       # Premium suite image
│   │   │   └── lakeview.jpg    # Lake view room image
│   │   └── /gallery
│   │       ├── gallery1.jpg    # Gallery: Hotel lobby with lake view
│   │       ├── gallery2.jpg    # Gallery: Fine dining restaurant
│   │       ├── gallery3.jpg    # Gallery: Swimming pool at golden hour
│   │       ├── gallery4.jpg    # Gallery: Spa and wellness
│   │       ├── gallery5.jpg    # Gallery: Garden pathway
│   │       ├── gallery6.jpg    # Gallery: Sunset over lake
│   │       ├── gallery7.jpg    # Gallery: Lake view suite
│   │       └── gallery8.jpg    # Gallery: Hotel exterior
│   ├── /video
│   │   └── hero.mp4            # Hero background video (PLACEHOLDER — add your own)
│   └── /icons
│       └── (reserved for custom icons)
│
└── README.md                   # This file
```

---

## B. Path Map — Every Asset Location

| Asset | Path | Used On |
|-------|------|---------|
| Hero video | `/assets/video/hero.mp4` | `index.html` (hero section) |
| Hero fallback image | `/assets/img/hero-fallback.jpg` | `index.html` (poster for video + fallback) |
| Lake parallax | `/assets/img/lake-parallax.jpg` | `index.html`, `experience.html` |
| Deluxe room | `/assets/img/rooms/deluxe.jpg` | `index.html`, `rooms.html` |
| Premium suite | `/assets/img/rooms/suite.jpg` | `index.html`, `rooms.html` |
| Lake view room | `/assets/img/rooms/lakeview.jpg` | `index.html`, `rooms.html` |
| Gallery 1–8 | `/assets/img/gallery/gallery[1-8].jpg` | `index.html`, `gallery.html` |
| Rooms hero | `/assets/img/rooms-hero.jpg` | `rooms.html` |
| Experience hero | `/assets/img/experience-hero.jpg` | `experience.html` |
| Gallery hero | `/assets/img/gallery-hero.jpg` | `gallery.html` |
| About hero | `/assets/img/about-hero.jpg` | `about.html` |
| Contact hero | `/assets/img/contact-hero.jpg` | `contact.html` |

---

## C. Editable Tokens

All site-wide configurable values live in **`/js/core.config.js`**.

### [CONTACT]

```javascript
WHATSAPP_NUMBER: '919XXXXXXXXX'   // Country code + number (no + or spaces)
EMAIL: 'yourhotel@gmail.com'      // Booking inquiry email
PHONE_DISPLAY: '+91 9XXX XXX XXX' // Display format shown on site
```

### [CONTENT]

```javascript
HOTEL_NAME: 'SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL'
TAGLINE: 'Stillness by the Lake'
ADDRESS: 'Near the Lake, City, State, India'
MAPS_URL: 'https://maps.google.com/?q=your+hotel+location'
```

### [ROOM_TYPES]

Each room object in the `ROOMS` array:

```javascript
{
  id: 'deluxe',           // Unique identifier
  title: 'Deluxe Room',   // Display name
  tag: 'Comfort',         // Category label
  price: '₹2,500',        // Display price
  priceNote: '/ night',   // Price suffix
  guests: 2,              // Max occupancy
  size: '280 sq ft',      // Room size
  image: 'assets/img/rooms/deluxe.jpg',  // Image path
  description: '...'      // Short description
}
```

### [TESTIMONIALS]

Each testimonial in the `TESTIMONIALS` array:

```javascript
{
  quote: 'Guest quote text...',
  author: 'Name M.',
  location: 'City, India',
  stars: 5
}
```

### [SOCIAL]

```javascript
SOCIAL: {
  instagram: '#',    // Replace with your Instagram URL
  facebook: '#',     // Replace with your Facebook URL
  tripadvisor: '#'   // Replace with your TripAdvisor URL
}
```

---

## D. How to Edit Rooms

### Add a New Room

1. Open **`rooms.html`**
2. Find the last `<article class="blk-room-detail">` block
3. Copy the entire block and paste after it
4. Replace these values:
   - Image `src` attribute → your new room image path
   - `alt` text → descriptive alt for the new room
   - `.card--room__tag` → category (e.g., "Economy", "Family")
   - `.card--room__title` → room name
   - Guest count, size, bed type in meta items
   - Description paragraph
   - Price value
   - CTA link text
5. Add the room to **`/js/core.config.js`** in the `ROOMS` array
6. Optionally add a card to **`index.html`** in the `.blk-rooms__grid`

### Remove a Room

1. Delete the corresponding `<article>` block from `rooms.html`
2. Remove the card from `index.html` if present
3. Remove from `ROOMS` array in `core.config.js`

---

## E. How to Change Booking Logic

### WhatsApp Number

1. Open **`/js/core.config.js`**
2. Update `WHATSAPP_NUMBER` value:
   ```javascript
   WHATSAPP_NUMBER: '919876543210'  // Your actual number
   ```
3. Format: Country code + number, no spaces, no `+` sign

### Email Address

1. Open **`/js/core.config.js`**
2. Update `EMAIL` value:
   ```javascript
   EMAIL: 'youractual@gmail.com'
   ```

### Booking Message Template

1. Open **`/js/mod.booking.js`**
2. Find the `buildBookingMessage` function
3. Edit the message lines as needed
4. The function receives form data: `{ name, phone, checkin, checkout, roomType, guests }`

### Direct WhatsApp Link (in HTML)

The hero CTA and floating WhatsApp button have inline WhatsApp URLs as fallback.
Search for `919XXXXXXXXX` in all HTML files and replace with your number.

---

## F. How to Replace Images

### Replace a Room Image

1. Prepare your image (recommended: WebP or optimized JPG, < 200KB)
2. Save to `/assets/img/rooms/` with the same filename (e.g., `deluxe.jpg`)
3. Or change the path in `rooms.html` and `core.config.js`

### Replace a Gallery Image

1. Save new image to `/assets/img/gallery/`
2. Update the `src` in `gallery.html` and `index.html`
3. Update the `alt` text for accessibility

### Replace Hero Background

1. Save to `/assets/img/hero-fallback.jpg` (for the home hero)
2. Or update the `src` in the hero `<img>` tag

### Add Hero Video

1. Prepare an MP4 video (recommended: ≤ 5MB, 1080p, 15-30s loop)
2. Save to `/assets/video/hero.mp4`
3. The `<video>` tag in `index.html` will automatically pick it up
4. On mobile or if video fails, the fallback image is shown

---

## G. Design System Reference

### Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--clr-ink` | `#0A0A0A` | Primary background (dark sections) |
| `--clr-cream` | `#F4EFE6` | Secondary background (light sections) |
| `--clr-gold` | `#C6A969` | Accent (buttons, labels, highlights) |
| `--clr-gold-light` | `#D4BC82` | Hover state for gold |
| `--clr-gold-dark` | `#A88B4A` | Price text, emphasis |

### Typography

| Role | Font | Weight |
|------|------|--------|
| Headings | Playfair Display (serif) | 600–700 |
| Body | Inter (sans-serif) | 300–600 |
| Labels | Inter | 600, uppercase, 0.15–0.25em tracking |

### Spacing (8pt scale)

All spacing uses CSS custom properties: `--sp-1` (8px) through `--sp-12` (96px).

### Naming Convention (BEM-like)

- **Blocks**: `blk-hero`, `blk-rooms`, `blk-experience`
- **Elements**: `__title`, `__media`, `__cta`, `__body`
- **Modifiers**: `--dark`, `--gold`, `--sticky`, `--active`

Example:
```html
<section class="blk-hero blk-hero--dark">
  <h1 class="blk-hero__title"></h1>
  <a class="btn btn--primary blk-hero__cta"></a>
</section>
```

---

## H. Deployment Guide

### Option 1: Netlify

1. **Push to GitHub**:
   ```bash
   cd shreeji-lakeview
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/shreeji-lakeview.git
   git push -u origin main
   ```

2. **Deploy on Netlify**:
   - Go to [netlify.com](https://netlify.com) → Sign up / Log in
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repo
   - Build settings: leave blank (static site, no build step)
   - Publish directory: `/` (root)
   - Click "Deploy site"

3. **Custom domain** (optional):
   - Site settings → Domain management → Add custom domain
   - Update DNS records as instructed

### Option 2: Vercel

1. **Push to GitHub** (same as above)

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) → Sign up / Log in
   - Click "Add New..." → "Project"
   - Import your GitHub repo
   - Framework: "Other"
   - Output directory: `./`
   - Click "Deploy"

3. **Custom domain** (optional):
   - Project settings → Domains → Add your domain

### Option 3: Any Static Host

Since this is a purely static site (HTML/CSS/JS), it works on:
- **GitHub Pages**: Push to `main`, enable Pages in repo settings
- **Cloudflare Pages**: Connect repo, no build config needed
- **Firebase Hosting**: `firebase deploy` after setup
- **Any web server**: Just upload the files to your server's public directory

---

## I. Performance Notes

- **Images**: Currently JPG placeholders. For production, convert to **WebP** and keep each < 200KB
- **Video**: Hero video should be ≤ 5MB, MP4, H.264 codec. Falls back to image on mobile
- **Lazy loading**: All non-hero images use `loading="lazy"`
- **GSAP**: Loaded from CDN with fallback — site works without animations
- **CSS**: Split into component files for maintainability. For production, consider concatenating and minifying
- **JS**: ES6 modules. For production, consider bundling with a tool like Rollup or esbuild
- **Fonts**: Google Fonts loaded via `@import` in CSS. For faster loads, consider self-hosting

---

## J. Accessibility

- Semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`)
- `alt` text on all images
- `aria-label` on interactive elements
- Color contrast meets AA standards (gold on ink-black, ink-black on cream)
- Keyboard navigable (tabindex, focus states)
- Mobile-first responsive design

---

## K. Browser Support

- Chrome 80+
- Firefox 78+
- Safari 14+
- Edge 80+
- Mobile browsers (iOS Safari, Chrome for Android)

---

*Built with care for SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL*
