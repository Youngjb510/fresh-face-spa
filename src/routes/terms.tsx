import { createFileRoute } from "@tanstack/react-router";

import { CtaBand, PageHero, Section, SectionHead } from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, pageHead } from "~/lib/seo";
import { BOOKING_URL, PHONE_DISPLAY, PHONE_TEL, g } from "~/lib/site";

const PATH = "/terms/";

const DESCRIPTION =
  "Terms of service for Fresh Face Spa in San Diego: booking, prices, gift certificates and payments.";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      title: "Terms of Service | Fresh Face Spa, San Diego",
      description: DESCRIPTION,
      path: PATH,
      schema: breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Terms of service", path: PATH },
      ]),
    }),
  component: Terms,
});

const linkClass = "font-semibold text-gold hover:underline";

function Phone() {
  return (
    <a href={PHONE_TEL} className={linkClass}>
      {PHONE_DISPLAY}
    </a>
  );
}

function Terms() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Fresh Face Spa"
        title="Terms of"
        accent="Service"
        lede="The short version of how booking and paying for a visit to Fresh Face Spa works. Last updated: December 29, 2026."
        image={g("/gallery/9-P1029012.jpg")}
        imageAlt="The Fresh Face Spa treatment room with the studio sign and arched mirror"
      />

      <Section tone="linen">
        <SectionHead eyebrow="Who we are" title="About the" accent="studio" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            Fresh Face Spa is a boutique esthetician studio owned and operated by Raquel
            Cartlidge, Licensed Esthetician (LE). The studio has two San Diego locations:
          </p>
          <ul className="space-y-3">
            <li>
              <span className="font-semibold text-ink">Mission Valley</span> — 1640 Camino Del
              Rio N, Ste 206, Rm 116, San Diego, CA 92108. Open Monday to Sunday, 10:00 AM –
              7:00 PM.
            </li>
            <li>
              <span className="font-semibold text-ink">Chula Vista</span> — Sola Salon Studios,
              940 Eastlake Parkway, Suite 16, Chula Vista, CA 91914. Open Sundays and Mondays,
              10:00 AM – 7:00 PM.
            </li>
          </ul>
          <p>
            You can reach the studio at <Phone />.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Appointments" title="Booking and" accent="appointments" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            All services are by appointment. You can book through the{" "}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              online booking menu
            </a>
            , over the phone at <Phone />, or in person at the studio. Online booking is handled
            by Yocale, so Yocale&rsquo;s own{" "}
            <a
              href="https://www.yocale.com/terms-of-use"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Terms of Use
            </a>{" "}
            and{" "}
            <a
              href="https://www.yocale.com/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Privacy Policy
            </a>{" "}
            also apply to that booking. Appointments are subject to availability. If you need to
            cancel or reschedule an appointment, please give at least 24 hours&rsquo; notice by
            calling or texting the studio at <Phone />.
          </p>
        </div>
      </Section>

      <Section tone="linen">
        <SectionHead eyebrow="Treatments" title="Services and" accent="prices" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            The treatments offered, with their prices and durations, are shown in the booking
            menu. Prices are in US dollars and may change; the price shown in the booking menu
            when you book is the price that applies to that appointment.
          </p>
          <p>
            Every treatment is a cosmetic skincare service provided by a licensed esthetician.
            Nothing on this website is medical advice, and a facial is not a substitute for care
            from a physician or dermatologist. If you have a skin condition, an active infection,
            or a medical concern, please speak to your doctor first, and tell your esthetician
            about any allergies, medications, or recent procedures before your treatment.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Gifting" title="Gift" accent="certificates" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            Gift certificates are available in $50, $75, $100, $150 and $200 amounts and never
            expire. They can be used toward Fresh Face Spa treatments. Buy one in person at the
            studio, by calling <Phone />, or — if you would rather pay online — the studio can
            send you an invoice to pay through Yocale.
          </p>
        </div>
      </Section>

      <Section tone="linen">
        <SectionHead eyebrow="Checkout" title="Payments" accent="" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            Payment for treatments and gift certificates is taken at the studio or through the
            checkout in the booking menu. Fresh Face Spa does not collect card details on this
            website.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="This site" title="This" accent="website" />
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-mute">
          <p>
            The content on freshfacespasd.com is provided for general information about the
            studio and its treatments. We aim to keep prices, hours and treatment descriptions
            accurate; where anything on this page differs from the booking menu, the booking
            menu is the final word.
          </p>
          <p>
            We may update these terms as the studio changes — the &ldquo;last updated&rdquo; date
            above shows when this page last changed. Questions about anything here: call or text{" "}
            <Phone />.
          </p>
        </div>
      </Section>

      <CtaBand
        title="Ready to"
        accent="book?"
        text="Book your visit through the online menu, or call the studio with any questions about these terms."
      />
    </PageShell>
  );
}
