import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  Faq,
  HeroActions,
  PageHero,
  RelatedPages,
  Section,
  SectionHead,
  ServiceDetail,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, faqSchema, pageHead, serviceSchema } from "~/lib/seo";
import { getService } from "~/lib/services";
import { BOOKING_URL, g } from "~/lib/site";

const PATH = "/facial-for-men/";
const service = getService("The Gentleman's Facial");

const DESCRIPTION =
  "A facial for men in San Diego: deep pore cleansing, ingrown hair prevention, razor burn relief and a 10-minute face, neck and shoulder massage. $125.";

export const Route = createFileRoute("/facial-for-men")({
  head: () =>
    pageHead({
      title: "Men's Facial in San Diego | The Gentleman's Facial",
      description: DESCRIPTION,
      path: PATH,
      schema: [
        serviceSchema({
          name: service.name,
          description: service.copy,
          price: service.price,
          path: PATH,
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Treatments", path: "/facial-treatments/" },
          { name: service.name, path: PATH },
        ]),
        ...(service.faq?.length ? [faqSchema(service.faq)] : []),
      ],
    }),
  component: FacialForMen,
});

function FacialForMen() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Facials for men · Mission Valley, San Diego"
        title="A facial made for"
        accent="men's skin"
        lede="The Gentleman's Facial is tailored to the distinct needs of men's skin: daily shaving stress, congestion and environmental fatigue."
        image={g("/gallery/9-P1029012.jpg")}
        imageAlt="The Fresh Face Spa treatment room with the studio sign and arched mirror"
      >
        <HeroActions secondary={{ href: "#treatment", label: "See what's included" }} />
        <p className="mt-7 text-sm text-faint">
          {service.price} · {service.duration} · by appointment · open every day, 10am – 7pm
        </p>
      </PageHero>

      <Section tone="linen">
        <SectionHead
          eyebrow="What it helps with"
          title="Built around"
          accent="daily wear"
          aside="Shaving stress, congestion and environmental fatigue all show up on the skin. This facial is designed to address them."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              Shaving stress &amp; razor burn
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Clinical botanical hydration is used to calm razor burn.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              Ingrown hairs
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Gentle exfoliation to prevent ingrown hairs.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">
              Congestion &amp; tired skin
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              Deep pore cleansing clears congestion, and calming, hydrating care
              addresses environmental fatigue.
            </p>
          </div>
        </div>
      </Section>

      <Section id="treatment">
        <SectionHead
          eyebrow="The treatment"
          title="The Gentleman's"
          accent="Facial"
          aside="Finished with a signature 10-minute face, neck and shoulder massage to release tension and restore skin clarity."
        />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <ServiceDetail s={service} />
          <img
            src={g("/gallery/4-P1029005.jpg")}
            alt="Raquel Cartlidge, Licensed Esthetician nameplate beside skincare products on the studio shelf"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full rounded-3xl object-cover ring-1 ring-line/60"
          />
        </div>
      </Section>

      <Section tone="linen">
        <SectionHead
          eyebrow="Keep exploring"
          title="More from"
          accent="the studio"
        />
        <div className="mt-12">
          <RelatedPages
            items={[
              {
                path: "/facial-treatments/",
                title: "All treatments",
                text: "Facials, peels, dermaplaning and more, each with its own page, price and time.",
              },
              {
                path: "/high-end-esthetician/",
                title: "Meet Raquel",
                text: "The owner-run studio behind Fresh Face Spa, and the training behind it.",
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

      {service.faq?.length ? (
        <Section>
          <SectionHead eyebrow="FAQ" title="Common" accent="questions" />
          <Faq faq={service.faq} />
          <p className="mt-8 text-sm">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
            >
              Book the Gentleman's Facial
            </a>
          </p>
        </Section>
      ) : null}

      <CtaBand
        title="Ready for"
        accent="a reset?"
        text="Book the Gentleman's Facial online, or call the studio with any questions."
      />
    </PageShell>
  );
}
