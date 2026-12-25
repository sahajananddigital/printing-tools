export const SITE = {
  name: 'Printing Tools',
  shortName: 'Printing Tools',
  title: 'Printing Tools — Free Browser-Side PDF, Photo & Document Utilities',
  description:
    'Free, fast, 100% private online printing and document tools. Duplicate A5 invoices on A4, make passport photos, remove backgrounds with AI, merge & e-sign PDFs, extract text via OCR, and more—entirely in your browser.',
  author: 'Sahajanand Digital',
  githubUrl: 'https://github.com/sahajananddigital/printing-tools',
  contactEmail: 'support@sahajananddigital.github.io',
  siteUrl: import.meta.env.SITE || 'https://sahajananddigital.github.io',
  basePath: (import.meta.env.BASE_URL || '/printing-tools/').replace(/\/$/, ''),
  googleSiteVerification: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  gaMeasurementId: import.meta.env.PUBLIC_GA_MEASUREMENT_ID || '',
};

export const ADSENSE = {
  client: import.meta.env.PUBLIC_ADSENSE_CLIENT || 'ca-pub-5659963957549282',
  showPlaceholders:
    import.meta.env.DEV ||
    import.meta.env.PUBLIC_SHOW_AD_PLACEHOLDERS === 'true',
  slots: {
    top: import.meta.env.PUBLIC_ADSENSE_SLOT_TOP || '',
    inContent: import.meta.env.PUBLIC_ADSENSE_SLOT_IN_CONTENT || '',
    bottom: import.meta.env.PUBLIC_ADSENSE_SLOT_BOTTOM || '',
    sidebar: import.meta.env.PUBLIC_ADSENSE_SLOT_SIDEBAR || '',
  },
};

/**
 * Prefix a root-relative path with Astro's configured BASE_URL,
 * preserving trailing slashes for static directory routes.
 */
export function withBase(path = '/') {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  if (!path || path === '/') return cleanBase;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}

export function absoluteUrl(path = '/') {
  const origin = (SITE.siteUrl || 'https://sahajananddigital.github.io').replace(/\/$/, '');
  return `${origin}${withBase(path)}`;
}
