export const CONTACT = {
  brand: 'SIP WAVE',
  tagline: "Nature's freshness in every sip.",
  phoneDisplay: '+91 84648 68457',
  phoneHref: 'tel:+918464868457',
  whatsappNumber: '918464868457',
  whatsappHref:
    'https://wa.me/918464868457?text=Hi%20SIP%20WAVE%2C%20I%20would%20like%20to%20enquire%20about%20your%20packaged%20drinking%20water.',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'hello@sipwave.example.com',
  emailHref: `mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'hello@sipwave.example.com'}`,
  address: 'Madhapur, Hyderabad, Telangana 500081',
  hours: 'Mon – Sat: 8:00 AM – 8:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Madhapur,Hyderabad,Telangana+500081&output=embed',
} as const;
