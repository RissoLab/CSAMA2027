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
      <main className="flex-1 w-full min-w-0">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </>
  );
}
