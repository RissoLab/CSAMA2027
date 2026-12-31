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
      <main className="flex-1 w-full min-w-0 pt-28 sm:pt-0 xl:pl-(--sidebar-width)">
        {/* Reserve the sidebar's 256px (--sidebar-width) on the left only
            from xl up: the same breakpoint where the right "On this page"
            menu appears. Below xl no menu exists, so the text uses the
            full width and the (fixed) left panel slides in as a sheet
            overlay without moving the content. */}
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </>
  );
}
