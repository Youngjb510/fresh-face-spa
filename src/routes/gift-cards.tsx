import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  PageHero,
  RelatedPages,
  Section,
  SectionHead,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, pageHead } from "~/lib/seo";
import { PHONE_DISPLAY, PHONE_TEL, g } from "~/lib/site";

const PATH = "/gift-cards/";

const DESCRIPTION =
  "Fresh Face Spa gift certificates in $50, $75, $100, $150 and $200, with no expiration. Buy in person, by phone or with a Yocale invoice.";

const AMOUNTS = [50, 75, 100, 150, 200];

export const Route = createFileRoute("/gift-cards")({
  head: () =>
    pageHead({
      title: "Gift Certificates & Gift Cards | Fresh Face Spa, San Diego",
      description: DESCRIPTION,
      path: PATH,
      schema: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Gift certificates", path: PATH },
      ]),
    }),
  component: GiftCards,
});

function GiftCards() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Gift certificates · Fresh Face Spa"
        title="Give the gift of"
        accent="a facial"
        lede="Fresh Face Spa gift certificates start at $50 and never expire. A thoughtful gift for anyone who deserves a slow, calming treatment."
        image={g("/gallery/3-P1029004.jpg")}
        imageAlt="The gold Fresh Face Spa sign beside a framed line drawing"
      >
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href={PHONE_TEL} className="btn-primary">
            Call {PHONE_DISPLAY}
          </a>
          <a href={g("/facial-treatments/")} className="btn-ghost">
            See treatments
          </a>
        </div>
        <p className="mt-7 text-sm text-faint">Mission Valley, San Diego · open every day, 10am – 7pm</p>
      </PageHero>

      <Section tone="linen">
        <SectionHead
          eyebrow="Choose an amount"
          title="Five"
          accent="ways to give"
          aside="No expiration, so there is no rush to use it."
        />
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {AMOUNTS.map((n) => (
            <div key={n} className="card text-center">
              <p className="eyebrow">Gift certificate</p>
              <p className="mt-4 font-display text-5xl font-medium tracking-tight text-gold-display">
                ${n}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="How it works" title="Simple," accent="and personal" />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          <li className="card">
            <p className="eyebrow">Step 1</p>
            <h3 className="mt-3 font-display text-xl font-medium text-gold sm:text-2xl">
              Choose an amount
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              $50, $75, $100, $150 or $200.
            </p>
          </li>
          <li className="card">
            <p className="eyebrow">Step 2</p>
            <h3 className="mt-3 font-display text-xl font-medium text-gold sm:text-2xl">
              Get in touch
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Buy in person at the studio, or call{" "}
              <a href={PHONE_TEL} className="font-semibold text-gold hover:underline">
                {PHONE_DISPLAY}
              </a>
              . If you would rather pay online, Raquel can send you an invoice to pay through Yocale.
            </p>
          </li>
          <li className="card">
            <p className="eyebrow">Step 3</p>
            <h3 className="mt-3 font-display text-xl font-medium text-gold sm:text-2xl">
              Give it
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Hand it to someone who deserves a calm, restorative visit.
            </p>
          </li>
        </ol>
      </Section>

      <Section tone="linen">
        <SectionHead
          eyebrow="Gift ideas"
          title="Not sure what to"
          accent="give?"
          aside="A few places to start, depending on who it is for."
        />
        <div className="mt-12">
          <RelatedPages
            items={[
              {
                path: "/facial-for-men/",
                title: "For him",
                text: "The Gentleman's Facial, $125, made for men's skin.",
              },
              {
                path: "/facial-treatments/oxygen-glow-facial/",
                title: "For a glow",
                text: "The Oxygen Glow Facial, $200, to deeply hydrate and refresh skin tone.",
              },
              {
                path: "/high-end-esthetician/",
                title: "For someone special",
                text: "Meet Raquel and explore the treatments she offers.",
              },
            ]}
          />
        </div>
      </Section>

      <CtaBand
        title="Questions about"
        accent="gift certificates?"
        text="Call the studio and we will help you choose an amount."
      />
    </PageShell>
  );
}
