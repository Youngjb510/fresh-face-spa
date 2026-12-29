import type { ReactNode } from "react";

import type { Review } from "~/lib/reviews";
import type { MenuService } from "~/lib/services";
import {
  BOOKING_URL,
  GOOGLE_PLACE_URL,
  GOOGLE_REVIEW_COUNT,
  LOCATIONS,
  MAPS_URL_MISSION_VALLEY,
  PHONE_DISPLAY,
  PHONE_TEL,
  g,
} from "~/lib/site";

/* Building blocks for the dedicated pages. They reuse the homepage's classes
   (eyebrow, card, btn-primary, the gold display headings) so the pages read as
   one site. */

export function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  image,
  imageAlt,
  shape = "arch",
  media,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  image?: string;
  imageAlt?: string;
  // "arch" rounds the top into an arch; "soft" is an evenly rounded frame, for
  // photos with detail near the top corners.
  shape?: "arch" | "soft";
  // Replaces the photo, e.g. with a video.
  media?: ReactNode;
  children?: ReactNode;
}) {
  const rounding = shape === "arch" ? "rounded-t-[10rem] rounded-b-[2.5rem]" : "rounded-[2.5rem]";
  return (
    <section aria-label="Introduction" className="relative overflow-hidden bg-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-sage-soft/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-12rem] left-[-8%] h-[28rem] w-[28rem] rounded-full bg-sand/70 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight text-gold-display sm:text-5xl lg:text-6xl">
            {title} <span className="italic text-gold-display">{accent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">{lede}</p>
          {children}
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className={`absolute -inset-3 rotate-[-2deg] ${rounding} bg-sand`}
          />
          {media ?? (
            <img
              src={image}
              alt={imageAlt ?? ""}
              decoding="async"
              fetchPriority="high"
              className={`relative aspect-[4/5] w-full ${rounding} object-cover object-[center_22%] shadow-xl`}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export function HeroActions({ secondary }: { secondary?: { href: string; label: string } }) {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4">
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
        Book Now
      </a>
      {secondary ? (
        <a href={secondary.href} className="btn-ghost">
          {secondary.label}
        </a>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  tone = "ivory",
  children,
}: {
  id?: string;
  tone?: "ivory" | "linen";
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${tone === "linen" ? "bg-linen/60" : "bg-ivory"} py-20 lg:py-28`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  aside,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  aside?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-tight tracking-tight text-gold-display sm:text-5xl">
          {title} <span className="italic text-gold-display">{accent}</span>
        </h2>
      </div>
      {aside ? <p className="max-w-sm text-sm leading-relaxed text-mute">{aside}</p> : null}
    </div>
  );
}

export function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-sm text-mute">
      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sage" />
      <span>{children}</span>
    </li>
  );
}

// A service shown fully open, for pages about a single treatment.
export function ServiceDetail({
  s,
  note,
}: {
  s: MenuService;
  note?: string;
}) {
  return (
    <div className="card">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-2xl font-medium text-gold sm:text-3xl">{s.name}</h3>
        <p className="text-base font-semibold text-gold">
          {s.price}
          {s.duration ? <span className="font-normal text-mute"> · {s.duration}</span> : null}
        </p>
      </div>
      <p className="mt-4 text-base leading-relaxed text-mute">{s.copy}</p>
      {s.idealFor ? (
        <p className="mt-3 text-sm leading-relaxed text-mute">
          <span className="font-semibold text-ink">Ideal for:</span> {s.idealFor}
        </p>
      ) : null}
      {note ? <p className="mt-3 text-sm leading-relaxed text-mute">{note}</p> : null}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-deep">
          Included in your treatment
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {s.included.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
      </div>
      {s.addOns.length > 0 ? (
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-deep">Add-ons</p>
          <ul className="mt-2 space-y-1">
            {s.addOns.map((item) => (
              <li key={item} className="text-sm text-mute">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-7"
      >
        Book this treatment
      </a>
    </div>
  );
}

// Card linking to a treatment's own page.
export function TreatmentCard({ s }: { s: MenuService }) {
  const blurb = s.copy.split(/(?<=\.)\s/)[0];
  return (
    <a
      href={g(s.page)}
      className="card group flex flex-col transition-colors hover:border-sage"
    >
      <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">{s.name}</h3>
      <p className="mt-1 text-sm font-semibold text-gold">
        {s.price}
        {s.duration ? <span className="font-normal text-mute"> · {s.duration}</span> : null}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{blurb}</p>
      <span className="mt-5 text-sm font-semibold text-gold transition-transform group-hover:translate-x-0.5">
        Learn more →
      </span>
    </a>
  );
}

// Practical facts every treatment page repeats: price and time, where, booking.
export function GoodToKnow({ s }: { s: MenuService }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      <div className="card">
        <p className="eyebrow">Price &amp; time</p>
        <p className="mt-3 font-display text-3xl font-medium text-gold-display">{s.price}</p>
        <p className="mt-1 text-sm text-mute">{s.duration ?? "Duration varies"} · by appointment</p>
      </div>
      <div className="card">
        <p className="eyebrow">Where to find us</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          1640 Camino Del Rio N, Ste 206, Rm 116, San Diego, CA 92108
          <br />
          Open every day, 10am – 7pm
        </p>
        <p className="mt-3 text-sm">
          <a
            href={g("/how-to-find-us/")}
            className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
          >
            Parking &amp; directions →
          </a>
        </p>
      </div>
      <div className="card">
        <p className="eyebrow">Book online</p>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Pick a time that suits you, or call the studio with any questions.
        </p>
        <p className="mt-3 text-sm">
          <a
            href={PHONE_TEL}
            className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
          >
            Call {PHONE_DISPLAY}
          </a>
        </p>
      </div>
      {s.goodToKnow?.map((item) => (
        <div key={item.label} className="card">
          <p className="eyebrow">{item.label}</p>
          <p className="mt-3 text-sm leading-relaxed text-mute">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

// Closing call to action, styled like the homepage contact band.
export function CtaBand({
  title,
  accent,
  text,
}: {
  title: string;
  accent: string;
  text: string;
}) {
  return (
    <section className="bg-sage-deep py-20 text-ivory lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-sand">
            Book your visit
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-gold-display sm:text-5xl">
            {title} <span className="italic text-gold-display">{accent}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/90">{text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Now
            </a>
            <a href={PHONE_TEL} className="text-base font-semibold text-ivory underline-offset-4 hover:underline">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <address className="space-y-4 text-base not-italic leading-relaxed text-ivory/90">
          {LOCATIONS.filter((l) => l.active).map((l) => (
            <div key={l.id}>
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white">
                {l.name}
              </p>
              <p className="mt-2">
                {l.lines[0]}
                <br />
                {l.lines[1]}
                <br />
                {l.hours}
              </p>
            </div>
          ))}
          <p>
            <a
              href={MAPS_URL_MISSION_VALLEY}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ivory underline-offset-4 hover:underline"
            >
              Open Mission Valley in Maps
            </a>
            {" · "}
            <a href={g("/how-to-find-us/")} className="font-semibold text-ivory underline-offset-4 hover:underline">
              Parking &amp; directions
            </a>
          </p>
          <p className="text-sm text-ivory/80">
            <a
              href={GOOGLE_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-ivory hover:underline"
            >
              Rated 5 stars by {GOOGLE_REVIEW_COUNT} clients on Google.
            </a>
          </p>
        </address>
      </div>
    </section>
  );
}

// Links from one page to the others, so each page is reachable from the rest.
export function RelatedPages({
  items,
}: {
  items: { path: string; title: string; text: string }[];
}) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {items.map((it) => (
        <a
          key={it.path}
          href={g(it.path)}
          className="card group flex flex-col transition-colors hover:border-sage"
        >
          <h3 className="font-display text-xl font-medium text-gold sm:text-2xl">{it.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{it.text}</p>
          <span className="mt-4 text-sm font-semibold text-gold transition-transform group-hover:translate-x-0.5">
            Learn more →
          </span>
        </a>
      ))}
    </div>
  );
}

// Client reviews, quoted from Google.
export function ReviewCards({ reviews }: { reviews: Review[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => (
        <figure key={r.name} className="card flex flex-col">
          <p
            role="img"
            aria-label="5 out of 5 stars"
            className="text-lg tracking-[0.2em] text-gold-display"
          >
            ★★★★★
          </p>
          <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">
            &ldquo;{r.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-sm text-mute">
            <span className="font-semibold text-gold">{r.name}</span> ·{" "}
            <a
              href={GOOGLE_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-gold hover:underline"
            >
              Google review
            </a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ReviewsNote() {
  return (
    <p className="mt-8 text-sm text-mute">
      Rated 5 stars by {GOOGLE_REVIEW_COUNT} clients on Google.{" "}
      <a
        href={GOOGLE_PLACE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-gold underline-offset-4 hover:text-gold-display hover:underline"
      >
        Read more reviews on Google →
      </a>
    </p>
  );
}
