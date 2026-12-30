"use client";

import React from "react";
import ThemeToggler from "@/components/theme/toggler";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site.config";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { CommandMenu } from "./command-menu";
import MobileNav from "./mobile";
import { shouldShowSidebar, visibleMenuItems } from "@/lib/sidebar";

export default function Navbar() {
  const pathname = usePathname();
  // Show the sidebar toggle only where the left sidebar is actually rendered.
  const showSidebar = shouldShowSidebar(pathname);

  // Below sm there is no header bar: a floating hamburger in the top-left
  // opens the mobile menu (and, on section pages, a second button opens the
  // section sidebar).
  // Glass header (sm+): translucent background + blur, so content (and the
  // home banner, which extends underneath) shows through when scrolled.
  // Logo and menu text scale down on narrow widths so the horizontal menu
  // stays on one line from sm up.
  return (
    <>
      <div className="fixed left-3 top-3 z-50 flex items-center gap-2 sm:hidden">
        <MobileNav />
        {showSidebar && (
          <SidebarTrigger className="size-10 rounded-full border border-border/50 bg-background/70 backdrop-blur-md" />
        )}
      </div>

      <header className="sticky top-0 z-50 hidden w-full border-b border-border/50 bg-background/70 backdrop-blur-md sm:block">
        <nav className="mx-auto flex h-28 max-w-[1600px] items-center gap-2 px-3 sm:px-4">
          {/* Sidebar toggle, anchored to the far left. When the sidebar isn't
              shown, an invisible placeholder of the same size keeps the logo
              (and the rest of the bar) in exactly the same position. */}
          {showSidebar ? (
            <SidebarTrigger />
          ) : (
            <span className="size-7 shrink-0" aria-hidden />
          )}

          {/* Brand: conference logo (placeholder: 2026 logo, swap for the
              official 2027 logo when available). */}
          <Link href="/" className="flex shrink-0 items-center">
            <img
              src="/images/csama-logo.webp"
              alt={siteConfig.name}
              className="h-12 w-auto md:h-16 lg:h-20"
            />
          </Link>

          {/* Inline menu */}
          <div className="flex min-w-0 flex-1 items-center justify-center gap-1">
            {visibleMenuItems().map((item) => (
              <NavItemComponent
                key={item.title}
                title={item.title}
                href={item.href ?? ""}
              />
            ))}
          </div>

          {/* Right-side actions */}
          <div className="ml-auto flex items-center gap-1">
            {/* Search (wide screens). The component stays mounted at every size,
                so the ⌘K command palette always works. */}
            <div className="hidden items-center gap-2 2xl:flex">
              <CommandMenu />
            </div>

            <ThemeToggler />
          </div>
        </nav>
      </header>
    </>
  );
}

const NavItemComponent = ({
  title,
  href,
}: {
  title: string;
  href: string;
}) => {
  const pathname = usePathname();
  const active =
    pathname === href || (pathname.startsWith(href) && href !== "/");

  // Active state changes color only: changing font weight would change the
  // item width and make the centered menu shift on navigation.
  return (
    <Link
      href={href}
      className={cn(
        "px-1 py-1.5 text-xs font-normal whitespace-nowrap transition-colors md:px-1.5 md:text-sm lg:text-base",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {title}
    </Link>
  );
};
