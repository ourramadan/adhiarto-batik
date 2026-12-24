export interface CertificationSetting {
  enabled: boolean;
  label: string;
  detailsUrl: string;
  summary: string;
}

export const SITE_SETTINGS = {
  publicBrandName: 'Adhi Arto Batik Cap Solo',
  businessName: 'UD Adhi Arto',
  location: 'Solo Baru, Central Java, Indonesia',
  establishedYear: 2015,
  copyrightYear: 2024,

  // Editable pricing display mode:
  // 'indicative' shows listed USD prices + "Indicative FCA Indonesia..."
  // 'request' switches all listed prices to "Request pricing" before publication if preferred.
  pricingDisplayMode: 'indicative' as 'indicative' | 'request',
  pricingDisclaimer:
    'Indicative FCA Indonesia. Final pricing depends on specifications and order quantity.',
  requestPricingLabel: 'Request pricing',

  // Approval flag for regional partner claim in Export Process section:
  // Set to true only when owner approves evidence supporting "Trusted by partners in Europe, the USA and Asia".
  trustedPartnersClaimApproved: false,
  exportWelcomeText: 'Export inquiries welcome from international buyers.',
  trustedPartnersText: 'Trusted by partners in Europe, the USA and Asia.',

  // Contact settings (single editable source)
  contact: {
    address: 'Jl. Kenari 2, Solo Baru, Central Java 57552, Indonesia',
    primaryWhatsApp: {
      label: 'Primary Export Inquiry',
      display: '+62 821 3499 9997',
      raw: '6282134999997',
      url: 'https://wa.me/6282134999997',
    },
    secondaryWhatsApp: {
      label: 'Alternate Contact',
      display: '+62 812 9665 6851',
      raw: '6281296656851',
      url: 'https://wa.me/6281296656851',
    },
    email: 'info@adhiarto.web.id',
    emailHref: 'mailto:info@adhiarto.web.id',
    businessHours: 'Mon–Sat, 08:00–17:00 WIB (UTC+7)',
    slaWhatsApp: 'Same business day reply during workshop hours',
    slaEmail: 'Within 1 business day with written specification notes',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=110.8020%2C-7.6130%2C110.8310%2C-7.5890&layer=mapnik&marker=-7.6010%2C110.8165',
    mapsExternalUrl:
      'https://www.openstreetmap.org/search?query=Solo%20Baru%2C%20Sukoharjo%2C%20Central%20Java',
  },

  // Optional footer certification labels: enable only when owner supplies supporting evidence & detailsUrl.
  certifications: {
    sustainable: {
      enabled: false,
      label: 'Sustainable',
      detailsUrl: '',
      summary: 'Evidence and scope details available upon verification.',
    } as CertificationSetting,
    halal: {
      enabled: false,
      label: 'Halal Certified',
      detailsUrl: '',
      summary: 'Certificate details and scope available upon verification.',
    } as CertificationSetting,
  },

  // Commercial terms baseline (confirmed in final quotation)
  commercialNotes: {
    moq: 'Confirmed per product line and motif complexity in the final quotation.',
    leadTime: 'Confirmed upon sample approval and order schedule.',
    testResults: 'Fabric shrinkage, colorfastness, and GSM measurements confirmed on approved sample.',
    fcaPoint: 'Exact FCA Indonesia handover point confirmed in final proforma quotation.',
  },
};
