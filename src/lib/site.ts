export const SITE_URL = "https://freshfacespasd.com";

export const BOOKING_URL =
  "https://www.yocale.com/widget/fresh-face-spa?locations=170951";

export const PHONE_DISPLAY = "(619) 755-9045";
export const PHONE_TEL = "tel:+16197559045";

// Stated by Raquel (Dec 2026). Update as the number grows.
export const GOOGLE_REVIEW_COUNT = 89;

// Fresh Face Spa's own Google Business listing, built from its place ID. It
// opens the listing with directions and the Reviews tab (checked Dec 2026:
// 5.0 stars, 89 reviews).
export const GOOGLE_PLACE_URL =
  "https://www.google.com/maps/search/?api=1&query=Fresh+Face+Spa&query_place_id=ChIJnfI7I7FV2YARB1gNNPPH9_I";

export const MAPS_URL_MISSION_VALLEY = GOOGLE_PLACE_URL;

// Every location shown on the pages and in the structured data. Mission Valley
// is the studio's only location.
export const LOCATIONS = [
  {
    id: "mission-valley",
    name: "Mission Valley",
    active: true,
    lines: ["1640 Camino Del Rio N, Ste 206, Rm 116", "San Diego, CA 92108"],
    hours: "Monday – Sunday · 10:00 AM – 7:00 PM",
  },
] as const;

// Base path for asset URLs. Vite's `base` (import.meta.env.BASE_URL) is "/" on
// the live site. Every image, video and internal link goes through `g()` so it
// resolves correctly if the site is ever served from a subpath.
export const g = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
