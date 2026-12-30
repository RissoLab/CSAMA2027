"use client";

import React from "react";
import ThemeToggler from "@/components/theme/toggler";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { CalendarDaysIcon } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { CommandMenu } from "./command-menu";
import MobileNav from "./mobile";
import { shouldShowSidebar, visibleMenuItems } from "@/lib/sidebar";

export default function Navbar() {
  const pathname = usePathname();
  // Show the sidebar toggle only where the left sidebar is actually rendered.
  const showSidebar = shouldShowSidebar(pathname);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <nav className="mx-auto flex h-14 max-w-[1600px] items-center gap-2 px-3 sm:px-4">
        {/* Sidebar toggle, anchored to the far left. When the sidebar isn't
            shown, an invisible placeholder of the same size keeps the logo
            (and the rest of the bar) in exactly the same position. */}
        {showSidebar ? (
          <SidebarTrigger />
        ) : (
          <span className="size-7 shrink-0" aria-hidden />
        )}

        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold whitespace-nowrap"
        >
          <CalendarDaysIcon size={18} />
          {siteConfig.name}
        </Link>

        {/* Inline menu (large screens only) */}
        <div className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
          {visibleMenuItems().map((item) => (
            <NavItemComponent
              key={item.title}
              title={item.title}
              href={item.href ?? ""}
            />
          ))}
        </div>

        {/* Right-side actions */}
        <div className="ml-auto flex items-center gap-1 xl:ml-0">
          {/* Hamburger (below xl) */}
          <MobileNav />

          {/* Search (wide screens). The component stays mounted at every size,
              so the ⌘K command palette always works. */}
          <div className="hidden items-center gap-2 2xl:flex">
            <CommandMenu />
          </div>

          <ThemeToggler />
        </div>
      </nav>
    </header>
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
        "px-1.5 py-1.5 text-sm font-normal whitespace-nowrap transition-colors",
        active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      )}
    >
      {title}
    </Link>
  );
};
