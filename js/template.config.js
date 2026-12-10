/* =========================================================
   SADDLE & GRAIN — TEMPLATE CONFIG
   Edit this file to rebrand the kit. Loaded on every page.
   ========================================================= */
window.SG_TEMPLATE = {
  version: '1.0.0',

  brand: {
    name: 'Saddle & Grain',
    script: 'Saddle & Grain',
    subtitle: {
      en: 'Leather Goods',
      ar: 'جلود مصنوعة يدويًا'
    }
  },

  theme: {
    preset: 'espresso',
    allowUrlOverride: true,
    allowed: ['espresso', 'cognac', 'oak']
  },

  locale: {
    defaultLanguage: 'en',
    bilingual: true
  },

  commerce: {
    currency: 'USD',
    locale: 'en-US',
    freeShipping: 150,
    demoCheckout: true
  },

  contact: {
    email: 'hello@saddlegrain.co',
    phone: '+1 (503) 555-0148',
    phoneHref: '+15035550148',
    address: {
      en: '418 Marion Street\nPortland, Oregon 97205',
      ar: '418 شارع ماريون\nبورتلاند، أوريجون 97205'
    }
  },

  social: [
    { key: 'instagram', label: 'Instagram', url: '#' },
    { key: 'pinterest', label: 'Pinterest', url: '#' },
    { key: 'youtube', label: 'YouTube', url: '#' }
  ],

  features: {
    quickView: true,
    search: true,
    account: true,
    newsletter: true,
    bilingual: true,
    rtl: true,
    shopFilters: true
  }
};
