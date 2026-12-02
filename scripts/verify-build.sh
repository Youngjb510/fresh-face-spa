#!/usr/bin/env bash
# Fails if a build would publish a broken or disconnected site.
# Usage: scripts/verify-build.sh <build-log> [dist-dir]   (run from the repo root)
set -u
log="${1:-build.log}"
out="${2:-dist/client}"
fail=0

err() { echo "::error::$1"; fail=1; }

[ -s "$out/index.html" ] || err "index.html is missing or empty"

# Every deploy replaces the whole gh-pages branch, so a missing CNAME would
# disconnect freshfacespasd.com from the site.
grep -qx "freshfacespasd.com" "$out/CNAME" 2>/dev/null \
  || err "CNAME is missing or wrong; the live domain would be disconnected"

for f in robots.txt sitemap.xml og-image.jpg; do
  [ -s "$out/$f" ] || err "$f is missing from the build"
done

# Every page in the sitemap must have been built, and must name itself as its
# canonical URL (a wrong canonical tells Google the page is a duplicate).
if [ -f public/sitemap.xml ]; then
  for loc in $(grep -o '<loc>[^<]*</loc>' public/sitemap.xml | sed -e 's/<loc>//' -e 's#</loc>##'); do
    page_path="${loc#https://freshfacespasd.com}"
    file="$out${page_path}index.html"
    if [ ! -s "$file" ]; then
      err "$loc is in the sitemap but was not built ($file)"
    elif ! grep -q "rel=\"canonical\"[^>]*href=\"$loc\"" "$file"; then
      err "$loc has a missing or wrong canonical link"
    fi
  done
fi

if grep -q '^MISSING:' "$log" 2>/dev/null; then
  err "gallery images are referenced but missing from the build:"
  grep '^MISSING:' "$log"
fi

[ "$fail" -eq 0 ] && echo "Build looks deployable."
exit "$fail"
