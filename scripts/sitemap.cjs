#!/usr/bin/env node
// Generate out/sitemap.xml for the static export (NEXT_EXPORT=1).
//
// Zero dependencies: reads the Velite-generated content manifests and lists
// only the pages that are actually published (same filter as the menu).
// Skips silently on non-export builds (no out/ directory yet).
//
// NOTE: SITE_URL must match `origin` in src/config/site.config.ts.

const fs = require("fs");
const path = require("path");

const SITE_URL = (
  process.env.SITE_URL ?? "https://csama2027.bioconductor.eu"
).replace(/\/$/, "");
const BASE_PATH = process.env.NEXT_BASE_PATH ?? "";

const root = path.join(__dirname, "..");
const outDir = path.join(root, "out");
if (!fs.existsSync(outDir)) {
  console.log("[sitemap] skipping: no out/ directory (not a static export build)");
  process.exit(0);
}

const readJson = (file) => {
  const p = path.join(root, ".velite", file);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : [];
};

const urls = new Set();
urls.add(`${SITE_URL}${BASE_PATH}/`); // home

// Conference sections + subpages (published only)
for (const page of readJson("pages.json")) {
  if (page.published && page.slug) {
    urls.add(`${SITE_URL}${BASE_PATH}/${page.slug}/`);
  }
}
// Docs (published only; the empty-slug index doc is not a URL)
for (const doc of readJson("docs.json")) {
  if (doc.published && doc.slugAsParams) {
    urls.add(`${SITE_URL}${BASE_PATH}/${doc.slugAsParams}/`);
  }
}

const lastmod = new Date().toISOString().split("T")[0];
const items = [...urls]
  .sort()
  .map(
    (loc) =>
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;

fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml);
console.log(`[sitemap] wrote out/sitemap.xml (${urls.size} urls)`);
