import { GOOGLE_PLACE_URL, SITE_URL } from "~/lib/site";

export const SHARE_IMAGE = `${SITE_URL}/og-image.jpg`;
export const SHARE_TITLE = "Fresh Face Spa — Mission Valley, San Diego";
export const SHARE_DESCRIPTION =
  "Corrective, results-driven skincare wrapped in slow, calming rituals. Book your visit — open every day 10am–7pm.";

// Business details must match what the page shows. Chula Vista is open Sundays
// and Mondays only, as Raquel confirmed. There is deliberately no aggregateRating:
// Google ignores self-published ratings on a business's own site.
export const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DaySpa",
      "@id": `${SITE_URL}/#mission-valley`,
      name: "Fresh Face Spa",
      url: `${SITE_URL}/`,
      image: SHARE_IMAGE,
      description:
        "Boutique esthetician studio in Mission Valley, San Diego. Corrective, results-driven facials and fascia facial massage with Raquel Cartlidge.",
      telephone: "+1-619-755-9045",
      hasMap: GOOGLE_PLACE_URL,
      founder: { "@type": "Person", name: "Raquel Cartlidge" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "1640 Camino Del Rio N, Ste 206, Rm 116",
        addressLocality: "San Diego",
        addressRegion: "CA",
        postalCode: "92108",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "10:00",
          closes: "19:00",
        },
      ],
      sameAs: [
        "https://www.instagram.com/freshfacespasd/",
        "https://www.facebook.com/profile.php?id=61587966540511",
        "https://www.tiktok.com/@freshfacespasd",
      ],
    },
    {
      "@type": "DaySpa",
      "@id": `${SITE_URL}/#chula-vista`,
      name: "Fresh Face Spa, Chula Vista",
      url: `${SITE_URL}/`,
      image: SHARE_IMAGE,
      description:
        "Second Fresh Face Spa location, inside Sola Salon Studios in Chula Vista. Open Sundays and Mondays.",
      branchOf: { "@id": `${SITE_URL}/#mission-valley` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "940 Eastlake Parkway, Suite 16",
        addressLocality: "Chula Vista",
        addressRegion: "CA",
        postalCode: "91914",
        addressCountry: "US",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday", "Monday"],
          opens: "10:00",
          closes: "19:00",
        },
      ],
    },
  ],
};

type PageSeo = {
  title: string;
  description: string;
  // Path with leading and trailing slash, e.g. "/gift-cards/".
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  schema?: object | object[];
};

// Everything that must differ per page. Site-wide tags (share image, locale,
// twitter card) stay in the root route.
export function pageHead({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  schema,
}: PageSeo) {
  const url = `${SITE_URL}${path}`;
  const socialTitle = ogTitle ?? title;
  const socialDescription = ogDescription ?? description;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: socialTitle },
      { property: "og:description", content: socialDescription },
      { property: "og:url", content: url },
      { name: "twitter:title", content: socialTitle },
      { name: "twitter:description", content: socialDescription },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: (Array.isArray(schema) ? schema : schema ? [schema] : []).map((obj) => ({
      type: "application/ld+json",
      children: JSON.stringify(obj),
    })),
  };
}

// Service markup for a dedicated treatment page. `price` is the display price
// from the menu, e.g. "$125".
export function serviceSchema(opts: {
  name: string;
  description: string;
  price: string;
  path: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url,
    serviceType: opts.name,
    provider: {
      "@type": "DaySpa",
      "@id": `${SITE_URL}/#mission-valley`,
      name: "Fresh Face Spa",
      url: `${SITE_URL}/`,
    },
    areaServed: { "@type": "City", name: "San Diego" },
    offers: {
      "@type": "Offer",
      price: opts.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      url,
    },
  };
}

// Home > section > page trail, for search results.
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}
