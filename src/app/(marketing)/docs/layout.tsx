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
      <main className="flex-1 w-full min-w-0">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </>
  );
}
