import { ContentSidebar } from "@/components/ui/sidebar";
import { sectionEntries, shouldShowSidebar } from "@/lib/sidebar";

const SECTION = "travel-accommodation";

export default function Layout({ children }: { children: React.ReactNode }) {
  // The left sidebar is rendered only when this section has subpages to list.
  const showSidebar = shouldShowSidebar(`/${SECTION}`);
  const entries = sectionEntries(SECTION);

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
