// Global configuration for Metamorphosis Center Education.
// Change values here; every page reads from this file.

export const site = {
  name: 'Metamorphosis Center Education',
  url: 'https://metamorphosiscenteredu.gr',
  domainLabel: 'metamorphosiscenteredu.gr',

  /**
   * While the client is still confirming data (prices, hours, formats…), unconfirmed values
   * are shown with a dashed "προς επιβεβαίωση" marker so they are easy to spot in review.
   * Set to `false` for launch: pending values are then hidden instead of flagged.
   */
  showPending: true,

  phone: '2461 303 044',
  phoneHref: 'tel:+302461303044',
  email: 'hi@metamorphosiscenter.gr',
  location: 'Κοζάνη',
  address: 'Δρίζη 7, Κοζάνη',
  hours: 'Δευτέρα έως Παρασκευή, 10:00–21:00',

  prebook: {
    base: 'https://www.prebook.gr/metamorphosiscentergr',
    service: (id: number) => `https://www.prebook.gr/metamorphosiscentergr?service=${id}`,
    product: (id: number) => `https://www.prebook.gr/metamorphosiscentergr?product=${id}`,
  },

  parent: {
    home: 'https://metamorphosiscenter.gr/',
    services: 'https://metamorphosiscenter.gr/ypiresies/',
    therapists: 'https://metamorphosiscenter.gr/our-partners/',
    podcast: 'https://metamorphosiscenter.gr/podcasts/',
    terms: 'https://metamorphosiscenter.gr/terms/',
    privacy: 'https://metamorphosiscenter.gr/privacy-policy/',
    orders: 'https://metamorphosiscenter.gr/olitiki-akyrosis-paraggelias-epistrofon-kai-epistrofis-chrimaton/',
    freeCourses: 'https://metamorphosiscenter.gr/therapeytika-programmata/',
  },

  social: {
    facebook: 'https://www.facebook.com/MetamorphosisCenterVivianMagalia/',
    linkedin: 'https://www.linkedin.com/in/vivianmagalia/',
  },

  /** Free lesson used as the newsletter sign-up gift. */
  newsletterGift: {
    title: 'Τα πρώτα βήματα της Διαφραγματικής Αναπνοής',
    url: 'https://metamorphosiscenter.gr/online-shop/ta-prwta-bhmata-ths-diafragmatikhs-anapnohs/',
  },
} as const;
