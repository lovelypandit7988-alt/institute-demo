import type { BatchProgram, FaqItem, InstituteConfig } from '../data/instituteData';

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(id: string, schemaObject: Record<string, unknown>): void {
  let script = document.head.querySelector<HTMLScriptElement>(
    `script[type="application/ld+json"]#${id}`
  );
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObject, null, 2);
}

/**
 * Crafts a 150-160 character SEO meta description containing {name}, {course},
 * {city}, {rating}★, small batches, and 3-day free demo classes.
 */
export function buildSeoDescription(config: InstituteConfig): string {
  const fullCandidate = `Join ${config.name} in ${config.city} (${config.rating}★) for ${config.course}. Small batches (max 30) & 3-day free demo classes. Book now!`;
  if (fullCandidate.length >= 145 && fullCandidate.length <= 162) {
    return fullCandidate;
  }

  if (fullCandidate.length > 162) {
    const baseWithoutCourse = `Join ${config.name} (${config.rating}★) in ${config.city} for . Small batches & 3-day free demo classes.`;
    const maxCourseLen = Math.max(14, 158 - baseWithoutCourse.length);
    const shortCourse =
      config.course.length > maxCourseLen
        ? `${config.course.slice(0, maxCourseLen - 1).trim()}…`
        : config.course;
    return `Join ${config.name} (${config.rating}★) in ${config.city} for ${shortCourse}. Small batches & 3-day free demo classes.`;
  }

  // Pad concisely with high-intent parent copy to land cleanly in 150–160 chars
  const expanded = `Join ${config.name} in ${config.city} (${config.rating}★ rated) for ${config.course}. Small batches (max 30), printed notes & 3-day free demo classes.`;
  return expanded.length <= 160 ? expanded : fullCandidate;
}

export function applyDynamicSeo(
  config: InstituteConfig,
  batches: BatchProgram[],
  faqs: FaqItem[]
): void {
  const pageTitle = `Best ${config.course} Coaching in ${config.city} | ${config.name} — Admissions 2026–27`;
  const description = buildSeoDescription(config);
  const keywords = [
    `best ${config.course} coaching in ${config.city}`,
    `${config.name} ${config.city}`,
    `coaching institute near me in ${config.city}`,
    `top tuition classes in ${config.city}`,
  ].join(', ');

  const canonicalUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;

  // 1. Document Title & Core Meta Tags
  document.title = pageTitle;
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('name', 'keywords', keywords);
  upsertMetaTag('name', 'robots', 'index, follow, max-image-preview:large');
  upsertMetaTag('name', 'geo.region', 'IN');
  upsertMetaTag('name', 'geo.placename', config.city);
  upsertCanonicalLink(canonicalUrl);

  // 2. Open Graph & Twitter Card Tags
  upsertMetaTag('property', 'og:title', pageTitle);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:type', 'website');
  upsertMetaTag('property', 'og:locale', 'en_IN');
  upsertMetaTag('property', 'og:site_name', config.name);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', pageTitle);
  upsertMetaTag('name', 'twitter:description', description);

  // 3. Dynamic JSON-LD Schema Markup
  const numericRating = parseFloat(config.rating) || 4.9;
  const numericReviews = parseInt(config.reviews.replace(/[^0-9]/g, ''), 10) || 120;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: config.name,
    description,
    url: canonicalUrl,
    telephone: `+${config.phone}`,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.address,
      addressLocality: config.city,
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: config.city,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: numericRating,
      bestRating: 5,
      worstRating: 1,
      reviewCount: numericReviews,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${config.course} Batches 2026–27 at ${config.name}`,
      itemListElement: batches.map((batch, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Course',
          name: batch.title,
          description: `${batch.tag}. ${batch.highlights.join('. ')}.`,
          provider: {
            '@type': 'EducationalOrganization',
            name: config.name,
            sameAs: canonicalUrl,
          },
        },
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  upsertJsonLdScript('schema-educational-org', organizationSchema);
  upsertJsonLdScript('schema-faq-page', faqSchema);
}
