import { createFileRoute } from "@tanstack/react-router";

import {
  CtaBand,
  HeroActions,
  PageHero,
  Section,
  SectionHead,
} from "~/components/blocks";
import { PageShell } from "~/components/chrome";
import { breadcrumbSchema, pageHead } from "~/lib/seo";
import {
  MAPS_URL_MISSION_VALLEY,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  g,
} from "~/lib/site";

const PATH = "/how-to-find-us/";

// The numbered directions, from the video and the studio's own directions.
const STEPS = [
  "Coming from Camino de la Reina, turn right toward the Michaels parking lot.",
  "Continue driving straight.",
  "Enter the underground parking garage beneath the DXL store.",
  "Park near section E4 or nearby.",
  "Walk toward the pedestrian ramp.",
  "Walk up the ramp to the shopping center.",
  "Look for the entrance to Phenix Salon Suites, where Fresh Face Spa is located.",
];

// What the video shows, with the second each line appears on screen. The
// video has on-screen text only: there is no spoken narration.
const TRANSCRIPT: { at: string; text: string }[] = [
  { at: "0:01", text: "Where to park towards Fresh Face Spa." },
  { at: "0:02", text: "From Camino de la Reina." },
  { at: "0:05", text: "Turn right towards the Michaels parking lot." },
  { at: "0:10", text: "Straight." },
  { at: "0:13", text: "To the basement parking lot." },
  { at: "0:17", text: "Park near section E4 or nearby." },
  { at: "0:21", text: "Walk to the ramp." },
  { at: "0:30", text: "And there's the Phenix salon." },
];

const DESCRIPTION =
  "How to find Fresh Face Spa in Mission Valley, San Diego: a short video and step-by-step directions from the parking garage to Phenix Salon Suites.";

const TRANSCRIPT_TEXT = TRANSCRIPT.map((t) => t.text).join(" ");

export const Route = createFileRoute("/how-to-find-us")({
  head: () =>
    pageHead({
      title: "How to Find Us & Where to Park | Fresh Face Spa, Mission Valley",
      description: DESCRIPTION,
      path: PATH,
      schema: [
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How to find us", path: PATH },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "How to find Fresh Face Spa and where to park",
          description:
            "A walkthrough from Camino de la Reina to the parking garage and up the ramp to Phenix Salon Suites, where Fresh Face Spa is located in Mission Valley, San Diego.",
          thumbnailUrl: `${SITE_URL}/video/how-to-find-us-poster.jpg`,
          contentUrl: `${SITE_URL}/video/how-to-find-us.mp4`,
          uploadDate: "2026-12-01",
          duration: "PT33S",
          transcript: TRANSCRIPT_TEXT,
        },
      ],
    }),
  component: HowToFindUs,
});

function HowToFindUs() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Directions & parking · Mission Valley"
        title="How to find"
        accent="Fresh Face Spa"
        lede="Visiting for the first time? Here is a quick guide to finding us and where to park for easy access to the studio."
        media={
          <video
            controls
            playsInline
            preload="metadata"
            poster={g("/video/how-to-find-us-poster.jpg")}
            aria-label="Video: how to find Fresh Face Spa and where to park"
            className="relative aspect-[9/16] w-full rounded-[2.5rem] bg-ink object-cover shadow-xl"
          >
            <source src={g("/video/how-to-find-us.mp4")} type="video/mp4" />
          </video>
        }
      >
        <HeroActions secondary={{ href: "#directions", label: "Read the directions" }} />
        <p className="mt-7 text-sm text-faint">
          1640 Camino Del Rio N, Ste 206, Rm 116, San Diego, CA 92108
        </p>
      </PageHero>

      <Section id="directions" tone="linen">
        <SectionHead
          eyebrow="Driving directions"
          title="Step by"
          accent="step"
          aside="The same route as the video, in writing."
        />
        <ol className="mt-12 grid max-w-3xl gap-4">
          {STEPS.map((step, i) => (
            <li key={step} className="card flex items-start gap-5 !py-5">
              <span className="font-display text-3xl font-medium leading-none text-gold-display">
                {i + 1}
              </span>
              <span className="pt-1 text-base leading-relaxed text-ink">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-mute">
          Please do not hesitate to call with any questions:{" "}
          <a href={PHONE_TEL} className="font-semibold text-gold hover:underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      </Section>

      <Section id="transcript">
        <SectionHead
          eyebrow="Video transcript"
          title="What the video"
          accent="shows"
          aside="The video uses on-screen text only, with no narration. Each line appears as the route reaches that point."
        />
        <ul className="mt-12 grid max-w-3xl gap-3">
          {TRANSCRIPT.map((t) => (
            <li key={t.at} className="flex items-baseline gap-5 border-b border-line pb-3">
              <span className="w-12 shrink-0 font-semibold tabular-nums text-gold">{t.at}</span>
              <span className="text-base text-ink">{t.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="linen">
        <SectionHead eyebrow="The address" title="Find us" accent="on the map" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="card">
            <p className="eyebrow">Mission Valley</p>
            <address className="mt-3 text-base not-italic leading-relaxed text-mute">
              Fresh Face Spa, inside Phenix Salon Suites
              <br />
              1640 Camino Del Rio N, Ste 206, Rm 116
              <br />
              San Diego, CA 92108
              <br />
              Monday – Sunday · 10:00 AM – 7:00 PM
            </address>
            <p className="mt-4 text-sm">
              <a
                href={MAPS_URL_MISSION_VALLEY}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
              >
                Open in Google Maps →
              </a>
            </p>
          </div>
          <div className="card">
            <p className="eyebrow">Good to know</p>
            <ul className="mt-3 space-y-2 text-base leading-relaxed text-mute">
              <li>Visits are by appointment, booked online or by phone.</li>
              <li>Park in the underground garage, near section E4.</li>
              <li>Take the pedestrian ramp up to the shopping center.</li>
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand
        title="See you at"
        accent="the studio"
        text="Book your visit online, or call if you get turned around on your way in."
      />
    </PageShell>
  );
}
