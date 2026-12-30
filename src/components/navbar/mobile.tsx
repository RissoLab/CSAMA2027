"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MenuIcon } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import Link from "next/link";
import ThemeToggler from "@/components/theme/toggler";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { sectionEntries, visibleMenuItems } from "@/lib/sidebar";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Glass chip (matches the header's translucency); the wrapper in
          navbar/index.tsx pins it to the top-left. */}
      <SheetTrigger className="flex size-10 items-center justify-center rounded-full border border-border/50 bg-background/40 shadow-md shadow-black/5 backdrop-blur-xl backdrop-saturate-150">
        <MenuIcon className="size-5" />
      </SheetTrigger>
      {/* Solid panel: over the banner the translucent glass read muddy and
          the menu text was hard to read, so the sheet uses a plain theme
          background (correct in light and dark automatically). */}
      <SheetContent side="left" className="overflow-y-scroll bg-background">
        <SheetHeader className="items-center justify-center">
          <SheetTitle className="sr-only">{siteConfig.name}</SheetTitle>
          {/* Same logo as the header, replacing the former site name */}
          <Link href="/" className="my-2">
            <img
              src="/images/csama-logo.webp"
              alt={siteConfig.name}
              className="h-16 w-auto"
            />
          </Link>
        </SheetHeader>
        <div className="flex flex-col">
          {visibleMenuItems().map((item) => (
            <NavItemComponent
              key={item.title}
              title={item.title}
              href={item.href ?? ""}
              setOpen={setOpen}
            />
          ))}
        </div>
        <Separator className="my-2" />
        <div className="flex flex-col">
          {sectionEntries("docs").map((item) => (
            <NavItemComponent
              key={item.href}
              title={item.title}
              href={item.href}
              setOpen={setOpen}
            />
          ))}
        </div>
        <Separator className="my-2" />
        <div className="flex items-center justify-center gap-2">
          <ThemeToggler />
        </div>
      </SheetContent>
    </Sheet>
  );
}

const NavItemComponent = ({
  title,
  href,
  setOpen,
}: {
  title: string;
  href: string;
  setOpen: (open: boolean) => void;
}) => {
  const pathname = usePathname();
  const active =
    pathname === href || (pathname.startsWith(href) && href !== "/");

  return (
    <Link
      href={href}
      className={cn(
        "relative py-1 pl-4 cursor-pointer",
        "transition-all duration-200 ease-out"
      )}
      onClick={() => setOpen(false)}
    >
      <span
        className={cn(
          "relative z-10 text-muted-foreground",
          active ? "text-foreground font-semibold" : ""
        )}
      >
        {title}
      </span>
    </Link>
  );
};
