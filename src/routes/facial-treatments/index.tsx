import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  HeroActions,
  PageHero,
  Section,
  SectionHead,
  TreatmentCard,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, pageHead } from "~/lib/seo";
import { SERVICES } from "~/lib/services";
import { SITE_URL, g } from "~/lib/site";

const PATH = "/facial-treatments/";

const DESCRIPTION =
  "Every treatment at Fresh Face Spa in Mission Valley, San Diego: facials, peels, dermaplaning, microneedling and more, with prices and times.";

export const Route = createFileRoute("/facial-treatments/")({
  head: () =>
    pageHead({
      title: "Facials & Skin Treatments in San Diego | Fresh Face Spa",
      description: DESCRIPTION,
      path: PATH,
      schema: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Treatments", path: PATH },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Fresh Face Spa treatments",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.name,
            url: `${SITE_URL}${s.page}`,
          })),
        },
      ],
    }),
  component: Treatments,
});

function Treatments() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Treatments · Mission Valley, San Diego"
        title="Every treatment,"
        accent="in one place"
        lede="Facials, peels, dermaplaning, microneedling and more. Each treatment has its own page with what is included, how long it takes and what it costs."
        image={g("/gallery/9-P1029012.jpg")}
        imageAlt="The Fresh Face Spa treatment room with the studio sign and arched mirror"
      >
        <HeroActions secondary={{ href: "#menu", label: "Browse the menu" }} />
        <p className="mt-7 text-sm text-faint">Open every day, 10am – 7pm · by appointment</p>
      </PageHero>

      <Section id="menu" tone="linen">
        <SectionHead
          eyebrow="The menu"
          title="Find your"
          accent="treatment"
          aside="Not sure where to start? Call the studio and we will point you to the right one."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <TreatmentCard key={s.slug} s={s} />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready to"
        accent="book?"
        text="Book online, or call the studio to talk through which treatment is right for your skin."
      />
    </PageShell>
  );
}
