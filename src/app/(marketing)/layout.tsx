import { SidebarProvider } from "@/components/ui/sidebar";
import Navbar from "@/components/navbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // `flex-col` makes the provider stack the top menu bar above the content
    // row (which holds the optional left sidebar + page content).
    <SidebarProvider className="flex flex-col">
      <Navbar />
      {/* Always reserve the sidebar's 256px (--sidebar-width) before the
          content, on desktop: whether the sidebar is open, closed, or the
          section has none, the page starts at the same position and the
          (fixed) panel slides into this empty strip without overlapping. */}
      <div className="flex flex-1 min-h-0 md:pl-(--sidebar-width)">{children}</div>
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-muted-foreground">
          <p>Copyright (c) 2026, European Bioconductor Society e.V.</p>
          <p>
            The European Bioconductor Society e.V. is a registered association in Germany
            created to support Bioconductor’s mission to promote open source software in the
            life sciences and statistics.
          </p>
        </div>
      </footer>
    </SidebarProvider>
  );
}
