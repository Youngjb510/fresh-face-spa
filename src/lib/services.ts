/* The treatment menu: single source of truth for the homepage and every treatment page.
   Prices and durations match what Yocale (the booking system) shows. */

export type MenuService = {
  name: string;
  price: string;
  duration: string | null;
  copy: string;
  idealFor: string | null;
  included: string[];
  addOns: string[];
  tag?: string;
  // URL-safe name, used for the dedicated page.
  slug: string;
  // Path of this treatment's own page.
  page: string;
  // Extra facts the client supplied, shown in the "Good to know" section.
  goodToKnow?: { label: string; text: string }[];
};

export const SERVICES: MenuService[] = [
  {
    name: "Dermaplaning Facial with Peel",
    slug: "dermaplaning-facial-with-peel",
    page: "/facial-treatments/dermaplaning-facial-with-peel/",
    price: "$200",
    duration: "70 min",
    copy: "Reveal your smoothest, most radiant complexion with this high performance dual treatment. Instant radiance. Leaves skin noticeably brighter, silky smooth and glowing after a single session. Deeper product penetration removes the barrier layer so serums and active ingredients work more effectively.",
    idealFor: "Dry, dull, uneven skin tone, sun damage and large pores.",
    included: ["Double Cleanse", "Enzyme", "Dermaplaning", "Peel", "Facial massage (hand & shoulder)", "Serum infusion", "LED light"],
    addOns: [],
  },
  {
    name: "Customized Facial",
    slug: "customized-facial",
    page: "/facial-treatments/customized-facial/",
    price: "$125",
    duration: "70 min",
    copy: "Tailored specifically to your skin's unique needs. This fully personalized treatment delivers maximum results by addressing your specific concern.",
    idealFor: "All skin types, including sensitive, congested, dry or aging skin.",
    included: ["Double Cleanse", "Exfoliation (enzyme mask)", "Extraction/steam", "Mask (depends on your skin type)", "Facial massage (hand & shoulder)", "LED light", "Serum, moisturizer, SPF"],
    addOns: ["Dermaplaning — $25", "Microdermabrasion — $30"],
  },
  {
    name: "Chemical Peel with Facial",
    slug: "chemical-peel-with-facial",
    page: "/facial-treatments/chemical-peel-with-facial/",
    price: "$175",
    duration: "75 min",
    copy: "Combine the ultimate relaxation with clinical grade resurfacing. This targeted treatment pairs the restorative steps of a classic facial — deep cleansing, gentle extraction — with an advanced chemical peel tailored to your specific skin goals.",
    idealFor: "Anti-aging, sun damaged, hyperpigmentation or breakout prone skin.",
    included: ["Double cleanse", "Light exfoliation", "Extraction (if needed)", "Facial massage (hand & shoulder)", "Chemical peel Jessner by Circadia"],
    addOns: [],
  },
  {
    name: "Liquid Microneedling (needle-less)",
    slug: "liquid-microneedling",
    page: "/facial-treatments/liquid-microneedling/",
    price: "$175",
    duration: "75 min",
    copy: "Our Bio micro needling — 10 million spicules — ensures optimal stimulation for collagen production and skin rejuvenation. It offers a manual treatment that replaces traditional microneedling and chemical peels.",
    idealFor: "Hyperpigmentation, dull skin, uneven skin tone, acne scars and texture.",
    included: ["Double cleanse", "Exfoliation", "Light extraction (if needed) / steam", "Facial massage (hand & shoulder)", "Mask", "Serum, SPF"],
    addOns: [],
  },
  {
    name: "Microdermabrasion",
    slug: "microdermabrasion",
    page: "/facial-treatments/microdermabrasion/",
    price: "$135",
    duration: "70 min",
    copy: "Refresh and polish your skin with this advanced physical exfoliation treatment. It sweeps away dull, dead skin cells and clears clogged pores to instantly reveal a softer, brighter and more refined skin surface.",
    idealFor: null,
    included: ["Double cleanse", "Exfoliation", "Light extraction/steam", "Mask", "Facial massage (hand & shoulder)", "LED light", "Serum, moisturizer, SPF"],
    addOns: [],
    goodToKnow: [
      {
        label: "Aftercare",
        text: "No steam, avoid sun exposure, no gym for 24 hours, and drink lots of water.",
      },
      {
        label: "Adding it to another treatment",
        text: "If microdermabrasion is being added to another treatment, wait 2 weeks or until any redness is gone.",
      },
    ],
  },
  {
    name: "Hydra Glow Facial",
    slug: "hydra-glow-facial",
    page: "/facial-treatments/hydra-glow-facial/",
    price: "$175",
    duration: "75 min",
    copy: "Experience the ultimate deep cleanse and instant glow with our advanced hydro-dermabrasion treatment. This treatment can even skin tone, help treat acne, and reduce the appearance of enlarged pores and fine lines.",
    idealFor: null,
    included: ["Double cleanse", "Exfoliation (enzyme mask)", "Extraction/steam", "RF skin tightening", "Facial massage (hand & shoulder)", "Mask", "LED light", "Serum, moisturizer, SPF"],
    addOns: ["Dermaplaning — $25"],
  },
  {
    name: "Oxygen Glow Facial",
    slug: "oxygen-glow-facial",
    page: "/facial-treatments/oxygen-glow-facial/",
    price: "$200",
    duration: "70 min",
    copy: "A rejuvenating facial utilizing pure oxygen delivery and OxygenCeuticals formulated ampoules to deeply hydrate, refresh skin tone, and restore a clear, natural glow.",
    idealFor: null,
    included: ["Double cleanse", "Light exfoliation", "Customized oxygen infusion misting", "Signature facial & shoulder massage", "Protective barrier hydration"],
    addOns: [],
  },
  {
    name: "Anti Aging Facial",
    slug: "anti-aging-facial",
    page: "/facial-treatments/anti-aging-facial/",
    price: "$135",
    duration: "80 min",
    copy: "Renew, rebuild and lift aging or sluggish skin with this advanced anti-aging treatment. Instant firming & tightening delivers an immediate lifting effect, smoothing fine lines and softening deep wrinkles.",
    idealFor: null,
    included: ["Double cleanse", "Exfoliation", "Facial massage (hand & shoulder)", "Mask (lifting & firming)", "LED light", "Serum, moisturizer, SPF"],
    addOns: ["Dermaplaning — $20"],
  },
  {
    name: "Teen Clarifying Facial",
    slug: "teen-clarifying-facial",
    page: "/facial-treatments/teen-clarifying-facial/",
    price: "$90",
    duration: "60 min",
    copy: "Designed specifically for adolescent skin, this gentle yet effective facial addresses the unique skin changes caused by hormonal shifts, excess oil production and early breakouts.",
    idealFor: null,
    included: ["Double Cleanse", "Exfoliation", "Light extraction (if needed) / steam", "Mask", "Serum, moisturizer, SPF"],
    addOns: [],
    goodToKnow: [
      {
        label: "Age & consent",
        text: "Teens can start at age 15 with a parent-signed consent.",
      },
      {
        label: "How often",
        text: "Frequency depends on the severity of the skin; best every month.",
      },
    ],
  },
  {
    name: "The Gentleman's Facial",
    slug: "facial-for-men",
    page: "/facial-for-men/",
    price: "$125",
    duration: "70 min",
    copy: "Tailored specifically to the distinct needs of men's skin, this treatment addresses daily shaving stress, congestion, and environmental fatigue. Key focus: calming, hydrating, deep pore cleansing.",
    idealFor: null,
    included: ["Deep pore cleansing", "Gentle exfoliation to prevent ingrown hairs", "Clinical botanical hydration to calm razor burn", "Signature 10-minute face, neck & shoulder massage"],
    addOns: [],
    goodToKnow: [
      {
        label: "Beard & shaving",
        text: "Can be done with a beard; shaving before the facial is fine.",
      },
      {
        label: "How often",
        text: "Recommended every month or 3–4 weeks.",
      },
    ],
  },
  {
    name: "Back Facial",
    slug: "back-facial",
    page: "/facial-treatments/back-facial/",
    price: "$80",
    duration: "60 min",
    copy: "Treat a hard-to-reach area to the same deep-cleansing and skin-refining care as a classic facial.",
    idealFor: null,
    included: ["Double cleanse", "Exfoliation", "Extraction (if needed)", "Back massage", "Mask"],
    addOns: ["Microdermabrasion — $25"],
  },
];

export function getService(name: string): MenuService {
  const s = SERVICES.find((x) => x.name === name);
  if (!s) throw new Error(`Service not found: ${name}`);
  return s;
}

export function getServiceBySlug(slug: string): MenuService | undefined {
  return SERVICES.find((x) => x.slug === slug);
}
