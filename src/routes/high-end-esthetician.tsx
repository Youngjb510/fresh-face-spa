import { createFileRoute } from "@tanstack/react-router";

import {
  Bullet,
  CtaBand,
  HeroActions,
  PageHero,
  RelatedPages,
  ReviewCards,
  ReviewsNote,
  Section,
  SectionHead,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { ALL_REVIEWS } from "~/lib/reviews";
import { pageHead } from "~/lib/seo";
import { getService } from "~/lib/services";
import { g } from "~/lib/site";

const PATH = "/high-end-esthetician/";

const DESCRIPTION =
  "High-end esthetician in San Diego. Owner-run, by-appointment facials with advanced training in peels, dermaplaning, microdermabrasion and acne care.";

// Signature treatments shown as a short menu on this page.
const MENU = [
  "Dermaplaning Facial with Peel",
  "No Peel, Peel — Bio Skin",
  "Hydra Glow Facial",
  "Oxygen Glow Facial",
  "Liquid Microneedling (needle-less)",
  "Chemical Peel with Facial",
].map(getService);

const CREDENTIALS = [
  "Licensed esthetician",
  "Advanced Esthetics, 900-hour program (Bellus Academy)",
  "Chemical peel certification (Bellus Academy)",
  "Dermaplaning certification (Bellus Academy)",
  "Crystal and diamond tip microdermabrasion certification (Bellus Academy)",
  "Hydrodermabrasion certification (Bellus Academy)",
  "Face Reality Acne Expert Certification",
  "Circadia Peels (Circadia University)",
  "Oncology esthetics foundation training",
  "Barbicide sanitation and disinfection certification",
];

export const Route = createFileRoute("/high-end-esthetician")({
  head: () =>
    pageHead({
      title: "High-End Esthetician in San Diego | Fresh Face Spa",
      description: DESCRIPTION,
      path: PATH,
    }),
  component: HighEndEsthetician,
});

function HighEndEsthetician() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Raquel Cartlidge · Fresh Face Spa"
        title="A high-end esthetician"
        accent="in San Diego"
        lede="Fresh Face Spa is a boutique studio owned and run by esthetician Raquel Cartlidge. Every visit blends corrective, results-driven skincare with deeply relaxing technique."
        shape="soft"
        image={g("/gallery/32-P1029064.jpg")}
        imageAlt="Esthetician Raquel Cartlidge beside the lit arched mirror and gold sign in the Fresh Face Spa treatment room"
      >
        <HeroActions secondary={{ href: "#credentials", label: "Her training" }} />
        <p className="mt-7 text-sm text-faint">
          Mission Valley + Chula Vista · by appointment
        </p>
      </PageHero>

      <Section tone="linen">
        <SectionHead
          eyebrow="The studio"
          title="Personal,"
          accent="not rushed"
          aside="A boutique studio, owner-run, with skincare that is corrective and calming in the same visit."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              Tailored to you
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Treatments are tailored to your skin&rsquo;s unique needs, so each
              visit addresses your specific concern.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              Corrective and calming
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Results-driven skincare with deeply relaxing technique:
              clear-skin goals met with slow, calming rituals.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              A signature touch
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Fascia facial massage: a gentle, sculpting massage that releases
              tension in the face, neck and scalp for a softer, more lifted look.
            </p>
          </div>
        </div>
      </Section>

      <Section id="credentials">
        <SectionHead
          eyebrow="Training"
          title="Trained,"
          accent="and certified"
          aside="A selection of the certificates displayed in the studio."
        />
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <figure>
            <img
              src={g("/gallery/8-P1029010.jpg")}
              alt="Wall of framed certificates in the Fresh Face Spa studio, in the name of Raquel Cartlidge"
              loading="lazy"
              decoding="async"
              className="w-full rounded-3xl ring-1 ring-line/60"
            />
          </figure>
          <div>
            <ul className="grid gap-3">
              {CREDENTIALS.map((c) => (
                <Bullet key={c}>{c}</Bullet>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-mute">
              Raquel was also featured on the Bellus Academy blog, which
              followed how she turned her passion for esthetics into a
              purpose-driven business.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="linen">
        <SectionHead
          eyebrow="Reviews"
          title="What clients"
          accent="say"
          aside="In their own words, from Google."
        />
        <div className="mt-12">
          <ReviewCards reviews={ALL_REVIEWS} />
        </div>
        <ReviewsNote />
      </Section>

      <Section>
        <SectionHead
          eyebrow="Treatments"
          title="A few"
          accent="favorites"
          aside="Every treatment is by appointment, and each has its own page."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {MENU.map((s) => (
            <li
              key={s.name}
              className="card flex items-baseline justify-between gap-4 !py-5"
            >
              <a
                href={g(s.page)}
                className="font-display text-lg font-medium text-gold underline-offset-4 hover:text-gold-display hover:underline sm:text-xl"
              >
                {s.name}
              </a>
              <span className="shrink-0 text-sm font-semibold text-gold">
                {s.price}
                {s.duration ? (
                  <span className="font-normal text-mute"> · {s.duration}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">
          <a
            href={g("/facial-treatments/")}
            className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
          >
            See every treatment →
          </a>
        </p>
      </Section>

      <Section tone="linen">
        <SectionHead eyebrow="Keep exploring" title="More from" accent="the studio" />
        <div className="mt-12">
          <RelatedPages
            items={[
              {
                path: "/facial-for-men/",
                title: "Facials for men",
                text: "The Gentleman's Facial, $125, for shaving stress, congestion and razor burn.",
              },
              {
                path: "/facial-treatments/",
                title: "All treatments",
                text: "Facials, peels, dermaplaning and more, each with its own page, price and time.",
              },
              {
                path: "/gift-cards/",
                title: "Gift certificates",
                text: "Gift certificates from $50 to $200, with no expiration.",
              },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title="Book time with"
        accent="Raquel"
        text="Book online, or call the studio to talk through which treatment is right for your skin."
      />
    </PageShell>
  );
}
