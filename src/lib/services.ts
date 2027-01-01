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
  // Questions and answers for the FAQ section on this treatment's page.
  faq?: { q: string; a: string }[];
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
    faq: [
      {
        q: "What is a Customized Facial?",
        a: "A facial tailored to your skin type and concerns, with the mask and other details chosen for you.",
      },
      {
        q: "How do I know if it's right for me?",
        a: "It's a good choice if you're not sure which facial to book. Raquel will look at your skin and discuss your concerns.",
      },
      {
        q: "Is it suitable for sensitive skin?",
        a: "Yes, it can be adjusted. Tell Raquel about allergies or reactions before your treatment.",
      },
      {
        q: "Are extractions and steam included?",
        a: "They're used when appropriate for your skin.",
      },
      {
        q: "Can it help with acne?",
        a: "It can help cleanse congested skin. Painful or cystic acne should be seen by a dermatologist.",
      },
      {
        q: "Is there downtime?",
        a: "Usually none, though skin may be pink for a short time, especially after extractions.",
      },
      {
        q: "Can I add dermaplaning or microdermabrasion?",
        a: "Dermaplaning is $25 and microdermabrasion is $30. Raquel can tell you whether they suit your skin.",
      },
      {
        q: "How should I prepare?",
        a: "Tell Raquel about retinoids, acne medication, recent peels, sunburn or pregnancy.",
      },
      {
        q: "How often should I book?",
        a: "Raquel recommends every month or every 3 to 4 weeks.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $125 and takes 70 minutes.",
      },
    ],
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
    faq: [
      {
        q: "Will my skin peel, and for how long?",
        a: "You may have tightness, redness or flaking. Flaking often starts after 2 to 3 days and can last up to a week. Some people barely peel.",
      },
      {
        q: "Who shouldn't get a Jessner peel?",
        a: "Don't book if you're pregnant or breastfeeding, have taken isotretinoin recently, or have sunburn, broken skin or an active cold sore. Tell Raquel about allergies (especially to aspirin or salicylates), a history of cold sores or keloid scars, darker marks after irritation, and any medications.",
      },
      {
        q: "How should I prepare?",
        a: "Avoid tanning, waxing, scrubs, acids and retinoids for about a week beforehand, or as Raquel directs. Don't stop a prescription without asking your prescriber.",
      },
      {
        q: "What aftercare do I need?",
        a: "Use a gentle cleanser, moisturizer and daily SPF 30 or higher. Don't pick or scrub. Avoid heavy sweating, saunas and direct sun while you heal. Contact Raquel about blisters, swelling or worsening pain, and get medical care if it's severe.",
      },
      {
        q: "How many sessions might I need?",
        a: "It depends on your skin and goals. A series of 3 to 6 peels, about 3 to 4 weeks apart, is common.",
      },
    ],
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
    faq: [
      {
        q: "What is liquid microneedling?",
        a: "A treatment in which tiny needle-like particles called spicules are massaged into the skin. No needling device is used.",
      },
      {
        q: "How is it different from traditional microneedling?",
        a: "Traditional microneedling uses fine needles to make controlled punctures. This is a different, surface-level treatment, and results aren't equivalent.",
      },
      {
        q: "Does it hurt?",
        a: "It can feel prickly or sting, and you may feel that when touching your skin for a few days.",
      },
      {
        q: "Is there downtime?",
        a: "You may have redness, sensitivity or light flaking. How long it lasts varies.",
      },
      {
        q: "Can it help with acne scars?",
        a: "It may improve the look of texture and marks. It won't remove deep or pitted scars.",
      },
      {
        q: "Who should check before booking?",
        a: "Tell Raquel if you're pregnant or breastfeeding, have active acne, eczema, rosacea, sunburn or broken skin, have allergies (including to marine ingredients such as sponge), scar easily, or take or recently took isotretinoin.",
      },
      {
        q: "What should I do afterward?",
        a: "Wear sunscreen, keep skin moisturized, and avoid scrubs, acids, retinoids and heavy sun until it settles.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $175 and takes 75 minutes.",
      },
    ],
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
    faq: [
      {
        q: "What is microdermabrasion?",
        a: "A physical exfoliation treatment that removes dead surface skin, leaving it smoother and brighter.",
      },
      {
        q: "Does it hurt?",
        a: "It usually feels like light scratching or suction. Tell Raquel if it's uncomfortable.",
      },
      {
        q: "Is there downtime?",
        a: "Usually little or none, though skin may be pink or sensitive for a short time.",
      },
      {
        q: "Can it help with clogged pores?",
        a: "It can help clear surface buildup. It isn't a treatment for inflamed or cystic acne.",
      },
      {
        q: "How should I prepare?",
        a: "Avoid sunburn, waxing and strong exfoliants or retinoids for several days beforehand. Raquel can tell you how long to stop.",
      },
      {
        q: "What should I do afterward?",
        a: "No steam, avoid sun exposure, no gym for 24 hours, and drink lots of water. Wear sunscreen, moisturize and avoid scrubs, acids and retinoids for a few days.",
      },
      {
        q: "How often can I get it?",
        a: "Wait 2 weeks between treatments, or until any redness is gone.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $135 and takes 70 minutes.",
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
    faq: [
      {
        q: "What is the Hydra Glow Facial?",
        a: "A facial with hydrodermabrasion, exfoliation, extractions, RF skin tightening, massage, a mask and LED light.",
      },
      {
        q: "What does hydrodermabrasion do?",
        a: "It uses water-based suction to exfoliate and cleanse while adding hydration.",
      },
      {
        q: "What is RF skin tightening?",
        a: "Radiofrequency gently warms the skin to help it look firmer. Results are gradual and vary.",
      },
      {
        q: "Can it help with acne?",
        a: "It can help cleanse congested skin. Painful or cystic acne should be seen by a dermatologist.",
      },
      {
        q: "Is there downtime?",
        a: "Usually little or none, though you may be pink for a short time.",
      },
      {
        q: "Who should check before booking?",
        a: "Tell Raquel if you're pregnant, have a pacemaker or other implanted device, have metal implants, take or recently took isotretinoin, or have irritated or broken skin. RF or other steps may not be suitable.",
      },
      {
        q: "Can I add dermaplaning?",
        a: "Yes, for $25, if your skin is suitable.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $175 and takes 75 minutes.",
      },
    ],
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
    faq: [
      {
        q: "What is an oxygen facial?",
        a: "A facial that uses oxygen to apply a hydrating mist or serum to the skin.",
      },
      {
        q: "How is it different from the Customized Facial?",
        a: "This one centers on hydration and oxygen misting. The Customized Facial is adjusted to your wider skin concerns.",
      },
    ],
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
    faq: [
      {
        q: "What is the Anti-Aging Facial?",
        a: "A facial with exfoliation, massage, a firming peptide mask and LED light, for skin that looks tired or shows fine lines.",
      },
      {
        q: "What results can I expect?",
        a: "Skin may look smoother, firmer and more refreshed. Results vary and aren't permanent.",
      },
      {
        q: "Will it remove deep wrinkles?",
        a: "No. It can soften how lines look, but deep wrinkles need other treatments from a medical provider.",
      },
      {
        q: "Is there downtime?",
        a: "Usually none, though you may be a little pink afterward.",
      },
      {
        q: "Who should check before booking?",
        a: "Tell Raquel if you're pregnant or breastfeeding, have allergies or irritated skin, are light-sensitive, take medication that increases light sensitivity, or use retinoids.",
      },
      {
        q: "Can I add dermaplaning?",
        a: "Yes, for $20, if your skin is suitable.",
      },
      {
        q: "How often should I book?",
        a: "Raquel recommends every month or every 3 to 4 weeks.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $135 and takes 80 minutes.",
      },
    ],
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
    faq: [
      {
        q: "What is a teen facial?",
        a: "A gentle facial for skin affected by hormonal changes, excess oil and early breakouts.",
      },
      {
        q: "Can it help with teen acne?",
        a: "It cleanses oily, congested skin and can help with early breakouts. Persistent, painful or scarring acne should be seen by a dermatologist.",
      },
      {
        q: "What age is it for?",
        a: "Teens can start at age 15.",
      },
      {
        q: "Does a parent need to come or sign consent?",
        a: "A parent or guardian signs a consent form before the appointment.",
      },
      {
        q: "Are extractions always included?",
        a: "No, light extractions are done only if needed.",
      },
      {
        q: "What if my teen uses acne medication?",
        a: "Tell Raquel before booking, including about prescriptions such as isotretinoin or tretinoin, because some treatments may not be suitable.",
      },
      {
        q: "How often should a teen get a facial?",
        a: "It depends on the severity of the skin; every month is best.",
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
    faq: [
      {
        q: "Should I shave before my facial?",
        a: "Shaving beforehand is fine.",
      },
      {
        q: "Can I get it if I have a beard?",
        a: "Yes, the facial can be done with a beard.",
      },
      {
        q: "Is this my first facial? What should I expect?",
        a: "Raquel will go over your skin concerns, then cleanse, exfoliate, hydrate and massage.",
      },
      {
        q: "How often should I book?",
        a: "Every month or every 3 to 4 weeks is recommended.",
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
    faq: [
      {
        q: "What is a back facial?",
        a: "It's a facial-style treatment for your back, with cleansing, exfoliation, extractions if needed, a mask and a back massage.",
      },
      {
        q: "Can it help with back acne?",
        a: "It can help cleanse congested skin. See a dermatologist for painful, deep or scarring breakouts.",
      },
      {
        q: "Does it hurt?",
        a: "Extractions can be a little uncomfortable. Tell Raquel if you want her to adjust or stop.",
      },
      {
        q: "Should I get it before a wedding or event?",
        a: "Book at least a week ahead so any redness can settle, and try it well before the big day if it's your first time.",
      },
      {
        q: "Can I add microdermabrasion?",
        a: "Yes, for $25. It may not suit irritated, sunburned or actively inflamed skin.",
      },
      {
        q: "What aftercare do I need?",
        a: "No steam, avoid sun exposure, no gym for 24 hours, and drink lots of water.",
      },
      {
        q: "How much is it and how long does it take?",
        a: "It's $80 and takes 60 minutes.",
      },
    ],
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
