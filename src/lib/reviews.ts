/* Google reviews Raquel chose to feature (sent as screenshots, Dec 2026).
   Quotes are the reviewers' own words. Where a review is trimmed, the cut is
   marked with an ellipsis. Names are first name and last initial. */

export type Review = { name: string; quote: string };

export const REVIEWS = {
  erin: {
    name: "Erin M.",
    quote:
      "After careful assessment of San Diego facial spas and customer reviews, I feel very fortunate to have discovered Fresh Face Spa in Mission Valley, and the owner Raquel Cartlidge. She is very experienced and knowledgeable about skin care, and my appointment was absolutely wonderful! Calming, gentle, effective, and a self-care experience I will pursue again in the future as a repeat client. I genuinely recommend Raquel and Fresh Face Spa!",
  },
  cendy: {
    name: "Cendy G.",
    quote:
      "I'm soo glad I found Fresh Face Spa on TikTok! My skin looks a lot more hydrated and glowy just after one facial! … Raquel the owner is amazing and genuinely loves what she does! I appreciated all the little details to make me feel special like writing my name on the mirror, dimming the lights and offering me a water.",
  },
  izaya: {
    name: "Izaya M.",
    quote:
      "I had such an incredible experience at Fresh Face Spa with Raquel! She had such a beautiful, calming aura that made me feel comfortable and relaxed from the moment I arrived. She walked me through each step of the facial, making the entire experience feel so personal and intentional. The space was cozy and relaxing. I left feeling refreshed, relaxed, and with glowing skin!",
  },
  yoli: {
    name: "Yoli P.",
    quote:
      "I had an amazing experience from the moment I walked in. Raquel was welcoming and professional. I have very sensitive skin and have struggled with dryness for years, but my skin hasn't felt this clean and hydrated in ages. I highly recommend her!",
  },
  melissa: {
    name: "Melissa I.",
    quote:
      "… Raquel is extremely professional, welcoming, and talented provider! She is very accommodating; the check in/ first time process was seamless. As we got started she immediately made sure I was comfortable and relaxed, and continued to facilitate that throughout the session! I left feeling calmer, more restored, AND with beautiful glowing skin! I would recommend this to anyone and everyone!",
  },
} satisfies Record<string, Review>;

export const HOME_REVIEWS: Review[] = [REVIEWS.erin, REVIEWS.cendy, REVIEWS.izaya];
export const ALL_REVIEWS: Review[] = [
  REVIEWS.erin,
  REVIEWS.cendy,
  REVIEWS.izaya,
  REVIEWS.yoli,
  REVIEWS.melissa,
];
