import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SHARE_DESCRIPTION, SHARE_IMAGE, SHARE_TITLE } from "~/lib/seo";
import appCss from "~/styles/app.css?url";

const GOOGLE_TAG_ID = "GTM-N7LCX84Q";

export const Route = createRootRoute({
  // Site-wide tags only. Each page sets its own title, description, canonical
  // link and og:url through pageHead() (src/lib/seo.ts).
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Fresh Face Spa — Boutique Esthetician Studio in Mission Valley, San Diego",
      },
      { name: "theme-color", content: "#fbf8f3" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: SHARE_TITLE },
      { property: "og:description", content: SHARE_DESCRIPTION },
      { property: "og:site_name", content: "Fresh Face Spa" },
      { property: "og:locale", content: "en_US" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "The Fresh Face Spa treatment room with the studio sign and arched mirror",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
    // Google tag (requested by Kate, SEO). Rendered on every page; keep to one tag per page.
    scripts: [
      { src: `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`, async: true },
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
      },
    ],
  }),
  notFoundComponent: () => <div>Page not found</div>,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
