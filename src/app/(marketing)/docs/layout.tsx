import { ContentSidebar } from "@/components/ui/sidebar";
import { sectionEntries, shouldShowSidebar } from "@/lib/sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The left sidebar is rendered only when the docs have subpages to list.
  const showSidebar = shouldShowSidebar("/docs");
  const entries = sectionEntries("docs");

  return (
    <>
      {showSidebar && <ContentSidebar items={entries} />}
      <main className="flex-1 w-full min-w-0 pt-28 sm:pt-0 md:pl-(--sidebar-width)">
        {/* Always reserve the sidebar's 256px (--sidebar-width) on the left:
            whether the sidebar is open, closed, or the section has none,
            the page starts at the same position and the (fixed) panel
            slides into this empty strip without overlapping. */}
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </>
  );
}
