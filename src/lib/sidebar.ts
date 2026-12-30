import { docs, pages } from "#site/content";
import { siteConfig } from "@/config/site.config";
import { marketingConfig } from "@/config/marketing.config";

export type SidebarEntry = { title: string; href: string };

/**
 * All visible pages of a section (index + subpages), as sidebar entries.
 * Works for both the docs section and the conference sections, straight from
 * the content collections (no hand-maintained config). Unpublished pages are
 * excluded. Index first, then by title.
 */
export function sectionEntries(section: string): SidebarEntry[] {
  const entries =
    section === "docs"
      ? docs
          .filter((d) => d.published)
          .map((d) => ({
            title: d.title,
            href: d.slugAsParams ? `/docs/${d.slugAsParams}` : "/docs",
          }))
      : pages
          .filter(
            (p) =>
              p.published &&
              (p.slug === section || p.slug.startsWith(`${section}/`))
          )
          .map((p) => ({ title: p.title, href: `/${p.slug}` }));

  const rootHref = section === "docs" ? "/docs" : `/${section}`;
  return entries.sort((a, b) => {
    const aIdx = a.href === rootHref ? 0 : 1;
    const bIdx = b.href === rootHref ? 0 : 1;
    return aIdx !== bIdx ? aIdx - bIdx : a.title.localeCompare(b.title);
  });
}

/** A section warrants a sidebar only when it has visible subpages (beyond the index). */
function sectionHasSubpages(section: string): boolean {
  if (section === "docs")
    return docs.some((d) => d.slug !== "docs" && d.published);
  return pages.some((p) => p.slug.startsWith(`${section}/`) && p.published);
}

/** True when the section's index page exists and is published. */
function sectionIndexPublished(section: string): boolean {
  if (section === "docs")
    return docs.find((d) => d.slug === "docs")?.published ?? false;
  return pages.find((p) => p.slug === section)?.published ?? false;
}

/**
 * Top menu items, minus the ones whose section index page is not published.
 * Used by the navbar, the mobile menu and the command palette.
 */
export function visibleMenuItems() {
  return marketingConfig.filter((item) => {
    const section = (item.href ?? "").replace(/^\/+/, "").split("/")[0];
    return !section || sectionIndexPublished(section);
  });
}

/**
 * Decide whether the left sidebar (and its toggle button) should appear for a
 * pathname. Gated by the global `siteConfig.sidebar.enabled` flag and only
 * shown where the section actually has visible subpages to list.
 */
export function shouldShowSidebar(pathname: string): boolean {
  if (!siteConfig.sidebar.enabled) return false;

  const section = pathname.replace(/^\/+/, "").split("/")[0];
  if (!section) return false; // "/" (home) or unknown

  return sectionHasSubpages(section);
}
