export const siteConfig = {
  // Site Information
  name: 'Kelev Security SARL',
  description: 'Solutions de sécurité professionnelles',
  slogan: 'Plus qu\'un service, un engagement de sécurité',
  url: 'https://kelev-security.fr',
  
  // Contact Information
  contact: {
    phone: '+237 655 070 707',
    phoneLink: '+237655070707',
    whatsappLink: 'https://wa.me/237655070707',
    email: 'contactkelev-security@protonmail.com',
    address: 'Douala, Yassa, Cameroun',
    hours: {
      fr: 'Lundi - Vendredi: 8h-18h, Samedi: 9h-12h',
      en: 'Monday - Friday: 8am-6pm, Saturday: 9am-12pm'
    }
  },
  
  // Social Media
  social: {
    linkedin: 'https://linkedin.com/company/kelev-security',
    facebook: 'https://facebook.com/kelevsecurity',
    twitter: 'https://twitter.com/kelevsecurity'
  },
  
  // Forms Configuration
  forms: {
    formspreeId: 'mwpwjlwv',
    recaptchaSiteKey: null // Optional: Add your reCAPTCHA v3 site key here
  },
  
  // Analytics
  analytics: {
    enabled: false, // Set to true to enable Google Analytics
    trackingId: null // Add your Google Analytics tracking ID here
  },
  
  // SEO
  seo: {
    defaultImage: '/og-image.jpg',
    keywords: [
      'sécurité',
      'surveillance',
      'protection',
      'garde du corps',
      'télésurveillance',
      'sécurité événementielle',
      'conseil sécurité',
      'Douala',
      'Cameroun',
      'Cameroun security',
      'protection camerounaise'
    ],
    author: 'Kelev Security SARL'
  },
  
  // Navigation
  navigation: [
    { name: 'home', href: '/' },
    { name: 'services', href: '/services' },
    { name: 'blog', href: '/blog' },
    { name: 'gallery', href: '/gallery' },
    { name: 'contact', href: '/contact' }
  ],
  
  // Footer Links
  footerLinks: {
    company: [
      { name: 'À propos', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' }
    ],
    legal: [
      { name: 'Mentions légales', href: '/legal' },
      { name: 'Politique de confidentialité', href: '/privacy' },
      { name: 'CGU', href: '/terms' }
    ]
  }
};
