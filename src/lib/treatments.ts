/* Page-level details for each treatment's own page (everything except the
   price, time, ingredients and copy, which come from services.ts). */

export type TreatmentPage = {
  category: string;
  seoTitle: string;
  description: string;
  headline: string;
  accent: string;
  lede: string;
  image: string;
  imageAlt: string;
  related: string[];
};

const ROOM = "Esthetician Raquel Cartlidge in the Fresh Face Spa treatment room";

export const TREATMENT_PAGES: Record<string, TreatmentPage> = {
  "dermaplaning-facial-with-peel": {
    category: "Advanced skin treatment",
    seoTitle: "Dermaplaning Facial with Peel in San Diego | Fresh Face Spa",
    description:
      "Dermaplaning facial with a peel in Mission Valley, San Diego: brighter, silky-smooth skin after one session. $200 · 70 min. Book at Fresh Face Spa.",
    headline: "Dermaplaning facial",
    accent: "with peel",
    lede: "A high performance dual treatment for a smoother, more radiant complexion, with instant radiance after a single session.",
    image: "/gallery/16-P1029029.jpg",
    imageAlt: ROOM,
    related: ["chemical-peel-with-facial", "hydra-glow-facial", "oxygen-glow-facial"],
  },
  "customized-facial": {
    category: "Signature facial",
    seoTitle: "Customized Facial in San Diego | Fresh Face Spa",
    description:
      "A fully personalized facial tailored to your skin's needs, suitable for all skin types. $125 · 70 min in Mission Valley, San Diego. Book online.",
    headline: "A facial tailored to",
    accent: "your skin",
    lede: "Tailored specifically to your skin's unique needs. This fully personalized treatment addresses your specific concern.",
    image: "/gallery/13-P1029022.jpg",
    imageAlt: ROOM,
    related: ["oxygen-glow-facial", "hydra-glow-facial", "firming-peptide-facial"],
  },
  "chemical-peel-with-facial": {
    category: "Advanced skin treatment",
    seoTitle: "Chemical Peel with Facial in San Diego | Fresh Face Spa",
    description:
      "A chemical peel paired with a classic facial in Mission Valley, San Diego: deep cleansing, extraction and a Circadia Jessner peel. $175 · 75 min.",
    headline: "Chemical peel",
    accent: "with facial",
    lede: "Clinical grade resurfacing combined with the relaxation of a classic facial, tailored to your skin goals.",
    image: "/gallery/28-P1029054.jpg",
    imageAlt: ROOM,
    related: ["dermaplaning-facial-with-peel", "no-peel-peel-bio-skin", "liquid-microneedling"],
  },
  "no-peel-peel-bio-skin": {
    category: "Advanced skin treatment",
    seoTitle: "No Peel, Peel (Bio Skin) in San Diego | Fresh Face Spa",
    description:
      "Bio Skin Bio RePeel, a biphasic chemical peel with zero downtime, in Mission Valley, San Diego. $225 · 60 min. Book online at Fresh Face Spa.",
    headline: "The no-peel",
    accent: "peel",
    lede: "Maximum skin transformation with zero downtime: a biphasic chemical peel that works within the deeper layers of the skin.",
    image: "/gallery/4-P1029005.jpg",
    imageAlt: "Skincare products on the shelf beside the Raquel Cartlidge, Licensed Esthetician nameplate",
    related: ["chemical-peel-with-facial", "liquid-microneedling", "dermaplaning-facial-with-peel"],
  },
  "liquid-microneedling": {
    category: "Advanced skin treatment",
    seoTitle: "Needle-Less Liquid Microneedling in San Diego | Fresh Face Spa",
    description:
      "Needle-less liquid microneedling in Mission Valley, San Diego, for tone, texture and acne scars. $175 · 75 min. Book online at Fresh Face Spa.",
    headline: "Liquid microneedling,",
    accent: "without needles",
    lede: "Bio micro needling with 10 million spicules: a manual treatment that replaces traditional microneedling and chemical peels.",
    image: "/gallery/20-P1029042.jpg",
    imageAlt: ROOM,
    related: ["no-peel-peel-bio-skin", "microdermabrasion", "hydra-glow-facial"],
  },
  "microdermabrasion": {
    category: "Exfoliation & skin renewal",
    seoTitle: "Microdermabrasion in San Diego | Fresh Face Spa",
    description:
      "Microdermabrasion in Mission Valley, San Diego: sweeps away dull skin cells and clears clogged pores. $135 · 70 min. Book online at Fresh Face Spa.",
    headline: "A softer, brighter",
    accent: "skin surface",
    lede: "Advanced physical exfoliation that sweeps away dull, dead skin cells and clears clogged pores.",
    image: "/gallery/22-P1029044.jpg",
    imageAlt: ROOM,
    related: ["hydra-glow-facial", "dermaplaning-facial-with-peel", "back-facial"],
  },
  "hydra-glow-facial": {
    category: "Signature facial",
    seoTitle: "Hydra Glow Facial in San Diego | Fresh Face Spa",
    description:
      "Hydra Glow hydro-dermabrasion facial in Mission Valley, San Diego: a deep cleanse and instant glow. $175 · 75 min. Book online at Fresh Face Spa.",
    headline: "A deep cleanse,",
    accent: "an instant glow",
    lede: "An advanced hydro-dermabrasion treatment that can even skin tone and reduce the appearance of enlarged pores and fine lines.",
    image: "/gallery/38-P1029082.jpg",
    imageAlt: "Esthetician Raquel Cartlidge smiling in the Fresh Face Spa treatment room",
    related: ["oxygen-glow-facial", "microdermabrasion", "customized-facial"],
  },
  "oxygen-glow-facial": {
    category: "Signature facial",
    seoTitle: "Oxygen Glow Facial in San Diego | Fresh Face Spa",
    description:
      "Oxygen Glow Facial in Mission Valley, San Diego: pure oxygen infusion with OxygenCeuticals ampoules for hydration and glow. $200 · 70 min.",
    headline: "Oxygen Glow",
    accent: "Facial",
    lede: "A rejuvenating facial using pure oxygen delivery and OxygenCeuticals ampoules to deeply hydrate, refresh skin tone and restore a clear, natural glow.",
    image: "/gallery/39-P1029083.jpg",
    imageAlt: "Esthetician Raquel Cartlidge smiling beside the misting steamer in the treatment room",
    related: ["hydra-glow-facial", "customized-facial", "firming-peptide-facial"],
  },
  "firming-peptide-facial": {
    category: "Advanced skin treatment",
    seoTitle: "Firming Peptide Facial in San Diego | Fresh Face Spa",
    description:
      "Anti-aging firming peptide facial in Mission Valley, San Diego: instant lifting and smoother fine lines. $135 · 80 min. Book online at Fresh Face Spa.",
    headline: "An anti-aging facial for",
    accent: "firmer skin",
    lede: "Renew, rebuild and lift aging or sluggish skin, with instant firming and tightening for an immediate lifting effect.",
    image: "/gallery/25-P1029047.jpg",
    imageAlt: ROOM,
    related: ["oxygen-glow-facial", "dermaplaning-facial-with-peel", "customized-facial"],
  },
  "teen-clarifying-facial": {
    category: "Signature facial",
    seoTitle: "Teen Facial in San Diego | Fresh Face Spa",
    description:
      "A gentle facial for teen skin, for hormonal shifts, excess oil and early breakouts, in Mission Valley, San Diego. $90 · 60 min. Book online.",
    headline: "A gentle facial for",
    accent: "teen skin",
    lede: "Designed specifically for adolescent skin, this gentle yet effective facial addresses the skin changes caused by hormonal shifts, excess oil and early breakouts.",
    image: "/gallery/35-P1029069.jpg",
    imageAlt: ROOM,
    related: ["customized-facial", "hydra-glow-facial", "back-facial"],
  },
  "back-facial": {
    category: "Body treatment",
    seoTitle: "Back Facial in San Diego | Fresh Face Spa",
    description:
      "A back facial in Mission Valley, San Diego: deep cleansing, exfoliation and extraction with a back massage. $80 · 60 min. Book at Fresh Face Spa.",
    headline: "A facial for",
    accent: "your back",
    lede: "The same deep-cleansing, skin-refining care as a classic facial, for a hard-to-reach area.",
    image: "/gallery/9-P1029012.jpg",
    imageAlt: "The Fresh Face Spa treatment room with the studio sign and arched mirror",
    related: ["microdermabrasion", "customized-facial", "hydra-glow-facial"],
  },
};
