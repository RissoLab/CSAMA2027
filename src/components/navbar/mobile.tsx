"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  GithubIcon,
  MenuIcon,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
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
      <SheetTrigger className="flex size-10 items-center justify-center rounded-full border border-border/50 bg-background/70 backdrop-blur-md">
        <MenuIcon className="size-5" />
      </SheetTrigger>
      {/* Glass panel, same treatment as the header: translucent + blur */}
      <SheetContent side="left" className="overflow-y-scroll bg-background/70 backdrop-blur-md">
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
          <Button size="icon" variant="ghost" className="rounded-full" asChild>
            <a href={siteConfig.socials.github} target="_blank">
              <GithubIcon />
            </a>
          </Button>
          <Button size="icon" variant="ghost" className="rounded-full" asChild>
            <a href={siteConfig.socials.x} target="_blank">
              <svg
                viewBox="0 0 1200 1227"
                xmlns="http://www.w3.org/2000/svg"
                fill="var(--foreground)"
                className="size-3"
              >
                <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
              </svg>
            </a>
          </Button>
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
          "relative z-10 mix-blend-difference text-background dark:text-foreground/70",
          active ? "text-background dark:text-foreground font-semibold" : ""
        )}
      >
        {title}
      </span>
    </Link>
  );
};
