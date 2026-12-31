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
      {/* The 256px sidebar reservation (--sidebar-width) is applied per
          section in their layout.tsx (on <main>, from xl up — the same
          breakpoint where the right "On this page" menu appears), not
          here: the home page is fully centered on the whole width and
          must not be offset. */}
      <div className="flex flex-1 min-h-0">{children}</div>
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-muted-foreground">
          <p>Copyright (c) 2027, European Bioconductor Society e.V.</p>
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
