/* ============================================
   Core Config — Editable Tokens & Site Settings
   ============================================
   EDIT THIS FILE to customize hotel details.
   All site-wide values are centralized here.
   ============================================ */

export const SITE = {
  /* [CONTACT] — Update these with your actual details */
  HOTEL_NAME: 'SHREEJI GUEST HOUSE & THE LAKE VIEW HOTEL',
  TAGLINE: 'Stillness by the Lake',
  WHATSAPP_NUMBER: '919XXXXXXXXX',   // Country code + number, no + or spaces
  EMAIL: 'yourhotel@gmail.com',
  PHONE_DISPLAY: '+91 9XXX XXX XXX', // Human-readable for display

  /* [CONTENT] */
  ADDRESS: 'Near the Lake, City, State, India',
  MAPS_URL: 'https://maps.google.com/?q=your+hotel+location',

  /* [ROOM_TYPES] — Add/remove as needed */
  ROOMS: [
    {
      id: 'deluxe',
      title: 'Deluxe Room',
      tag: 'Comfort',
      price: '₹2,500',
      priceNote: '/ night',
      guests: 2,
      size: '280 sq ft',
      image: 'assets/img/rooms/deluxe.jpg',
      description: 'A comfortable retreat with modern amenities and warm interiors designed for restful nights.'
    },
    {
      id: 'suite',
      title: 'Premium Suite',
      tag: 'Luxury',
      price: '₹4,500',
      priceNote: '/ night',
      guests: 3,
      size: '420 sq ft',
      image: 'assets/img/rooms/suite.jpg',
      description: 'Spacious suite featuring separate living area, premium furnishings, and refined elegance.'
    },
    {
      id: 'lake-view',
      title: 'Lake View Room',
      tag: 'Signature',
      price: '₹5,500',
      priceNote: '/ night',
      guests: 2,
      size: '380 sq ft',
      image: 'assets/img/rooms/lakeview.jpg',
      description: 'Wake up to serene lake views through panoramic windows — the signature Shreeji experience.'
    }
  ],

  /* [NAVIGATION] */
  NAV_LINKS: [
    { label: 'Home', href: 'index.html' },
    { label: 'Rooms', href: 'rooms.html' },
    { label: 'Experience', href: 'experience.html' },
    { label: 'Gallery', href: 'gallery.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' }
  ],

  /* [TESTIMONIALS] */
  TESTIMONIALS: [
    {
      quote: 'The lake view from our room was absolutely mesmerizing. A truly peaceful retreat that felt like stepping into another world entirely.',
      author: 'Priya M.',
      location: 'Mumbai, India',
      stars: 5
    },
    {
      quote: 'Impeccable service and stunning surroundings. We celebrated our anniversary here and it exceeded every expectation we had.',
      author: 'Raj & Sneha K.',
      location: 'Delhi, India',
      stars: 5
    },
    {
      quote: 'The perfect weekend getaway. The rooms are beautifully designed, the lake is serene, and the hospitality is genuinely warm.',
      author: 'Amit S.',
      location: 'Ahmedabad, India',
      stars: 5
    },
    {
      quote: 'From the moment we arrived, we felt at home. The staff went above and beyond to make our stay memorable. Highly recommended.',
      author: 'Neha D.',
      location: 'Pune, India',
      stars: 5
    }
  ],

  /* [SOCIAL] */
  SOCIAL: {
    instagram: '#',
    facebook: '#',
    tripadvisor: '#'
  }
};
