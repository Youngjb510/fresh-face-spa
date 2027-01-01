import { createFileRoute, notFound } from "@tanstack/react-router";

import {
  CtaBand,
  Faq,
  HeroActions,
  PageHero,
  Section,
  SectionHead,
  ServiceDetail,
  TreatmentCard,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, faqSchema, pageHead, serviceSchema } from "~/lib/seo";
import { getServiceBySlug } from "~/lib/services";
import { g } from "~/lib/site";
import { TREATMENT_PAGES } from "~/lib/treatments";

function lookup(slug: string) {
  const service = getServiceBySlug(slug);
  const page = TREATMENT_PAGES[slug];
  if (!service || !page) throw notFound();
  return { service, page };
}

export const Route = createFileRoute("/facial-treatments/$slug")({
  loader: ({ params }) => {
    lookup(params.slug);
    return null;
  },
  head: ({ params }) => {
    const { service, page } = lookup(params.slug);
    return pageHead({
      title: page.seoTitle,
      description: page.description,
      path: service.page,
      schema: [
        serviceSchema({
          name: service.name,
          description: service.copy,
          price: service.price,
          path: service.page,
        }),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Treatments", path: "/facial-treatments/" },
          { name: service.name, path: service.page },
        ]),
        ...(service.faq?.length ? [faqSchema(service.faq)] : []),
      ],
    });
  },
  component: TreatmentPage,
});

function TreatmentPage() {
  const { slug } = Route.useParams();
  const { service, page } = lookup(slug);
  return (
    <PageShell>
      <PageHero
        eyebrow={`${page.category} · Mission Valley, San Diego`}
        title={page.headline}
        accent={page.accent}
        lede={page.lede}
        image={g(page.image)}
        imageAlt={page.imageAlt}
      >
        <HeroActions secondary={{ href: "#treatment", label: "See what's included" }} />
        <p className="mt-7 text-sm text-faint">
          {service.price}
          {service.duration ? ` · ${service.duration}` : ""} · by appointment
        </p>
      </PageHero>

      <Section id="treatment" tone="linen">
        <SectionHead
          eyebrow="The treatment"
          title="What's included,"
          accent="and the price"
          aside={service.name}
        />
        <div className="mt-12 max-w-3xl">
          <ServiceDetail s={service} />
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Keep exploring"
          title="Other"
          accent="treatments"
          aside="Every treatment is by appointment."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {page.related.map((r) => {
            const rel = getServiceBySlug(r);
            return rel ? <TreatmentCard key={r} s={rel} /> : null;
          })}
        </div>
        <p className="mt-8 text-sm">
          <a
            href={g("/facial-treatments/")}
            className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
          >
            See every treatment →
          </a>
        </p>
      </Section>

      {service.faq?.length ? (
        <Section tone="linen">
          <SectionHead eyebrow="FAQ" title="Common" accent="questions" />
          <Faq faq={service.faq} />
        </Section>
      ) : null}

      <CtaBand
        title="Book your"
        accent={service.name}
        text="Book online, or call the studio to talk through which treatment is right for your skin."
      />
    </PageShell>
  );
}
