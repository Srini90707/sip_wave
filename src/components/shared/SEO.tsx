import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '@/constants/site';
import { CONTACT } from '@/constants/contact';

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  /** Absolute or root-relative image used for social previews. */
  image?: string;
  /** Exclude the page from search indexes (e.g. 404). */
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_OG_IMAGE = '/images/hero/sip-wave-bottle-3d.jpg';

// Static, so it is built once per bundle instead of on every render.
const ORG_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness'],
  name: CONTACT.brand,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: CONTACT.phoneDisplay,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Madhapur',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500081',
    addressCountry: 'IN',
  },
  openingHours: 'Mo-Sa 08:00-20:00',
});

const toAbsoluteUrl = (value: string) =>
  /^https?:\/\//i.test(value) ? value : `${SITE_CONFIG.url}${value}`;

export function SEO({
  title,
  description = SITE_CONFIG.description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  jsonLd,
}: SEOProps) {
  const fullTitle = `${title} | ${CONTACT.brand}`;
  const url = path === undefined ? undefined : toAbsoluteUrl(path);
  const imageUrl = toAbsoluteUrl(image);

  // index.html ships a default title and description for crawlers that don't run
  // JavaScript; drop them once the page provides its own, so neither is duplicated.
  useEffect(() => {
    document.head.querySelectorAll('[data-default-meta]').forEach((el) => el.remove());
  }, []);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:site_name" content={CONTACT.brand} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={imageUrl} />
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {url && !noIndex && <link rel="canonical" href={url} />}
      <script type="application/ld+json">{ORG_JSON_LD}</script>
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
