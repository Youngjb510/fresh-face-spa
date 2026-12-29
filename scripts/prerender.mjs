// Static pre-render for GitHub Pages.
//
// Runs AFTER `vite build`. It reuses the site's own TanStack Start SSR handler
// (dist/server/server.js) to render every page listed in public/sitemap.xml to
// static HTML inside dist/client, so the whole `dist/client` folder is a
// deployable static site. "/" becomes dist/client/index.html and
// "/gift-cards/" becomes dist/client/gift-cards/index.html.
//
// To add a page: create its route in src/routes and add its URL to
// public/sitemap.xml. This script and the PR check both read that list.
//
// Usage:  node scripts/prerender.mjs
// Env:    PRERENDER_URL  (default "http://localhost/fresh-face-spa/")

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const mod = await import(join(root, "dist/server/server.js"));
// dist/server/server.js exports its fetch-capable handler as the default export
// ({ server as default }); createServerEntry is also available as a named export.
const server = mod.default ?? mod.server;

const base = new URL(process.env.PRERENDER_URL || "http://localhost/fresh-face-spa/");

const sitemap = await readFile(join(root, "public/sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1].trim()).pathname,
);
if (paths.length === 0) throw new Error("public/sitemap.xml lists no pages");

for (const path of paths) {
  const url = new URL(path.replace(/^\//, ""), base);
  const res = await server.fetch(
    new Request(url, { headers: { host: base.host, accept: "text/html" } }),
  );
  const html = await res.text();
  if (!res.ok) {
    throw new Error(`Pre-render of ${path} failed with status ${res.status}`);
  }
  const outDir = join(root, "dist/client", path);
  await mkdir(outDir, { recursive: true });
  const outPath = join(outDir, "index.html");
  await writeFile(outPath, html);
  console.log(`[prerender] wrote ${outPath} (${res.status}, ${html.length} bytes)`);
}

// The treatment pages used to live under /treatments/. Static hosting cannot
// send a 301, so each old address gets a small page that points to the new
// one (canonical link plus an instant refresh).
const redirect = (fromPath, toPath) =>
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title><link rel="canonical" href="https://freshfacespasd.com${toPath}"><meta http-equiv="refresh" content="0; url=${toPath}"></head><body><p>This page has moved to <a href="${toPath}">${toPath}</a>.</p></body></html>`;

async function writeRedirect(fromPath, toPath) {
  const outDir = join(root, "dist/client", fromPath);
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "index.html"), redirect(fromPath, toPath));
  console.log(`[prerender] redirect ${fromPath} -> ${toPath}`);
}

for (const path of paths) {
  if (!path.startsWith("/facial-treatments/")) continue;
  const oldPath = path.replace("/facial-treatments/", "/treatments/");
  await writeRedirect(oldPath, path);
}

// Treatments that were renamed or removed. Both the old /facial-treatments/
// address and its older /treatments/ equivalent point at the live page.
const MOVED = {
  "/facial-treatments/firming-peptide-facial/": "/facial-treatments/anti-aging-facial/",
  "/facial-treatments/no-peel-peel-bio-skin/": "/facial-treatments/",
};
for (const [fromPath, toPath] of Object.entries(MOVED)) {
  await writeRedirect(fromPath, toPath);
  await writeRedirect(fromPath.replace("/facial-treatments/", "/treatments/"), toPath);
}
