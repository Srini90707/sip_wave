import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '@/constants/site';
import { CONTACT } from '@/constants/contact';

interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  jsonLd?: Record<string, unknown>;
}

export function SEO({
  title,
  description = SITE_CONFIG.description,
  path = '',
  jsonLd,
}: SEOProps) {
  const fullTitle = `${title} | ${CONTACT.brand}`;
  const url = `${SITE_CONFIG.url}${path}`;

  const orgJsonLd = {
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
    openingHours: CONTACT.hours,
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <link rel="canonical" href={url} />
      <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
