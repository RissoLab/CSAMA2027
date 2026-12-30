import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "CSAMA 2027",
  title: "CSAMA 2027 - Biological Data Science",
  description:
    "The one-week intensive summer school Biological Data Science teaches advanced computational analyses of modern molecular data types in biology and biomedicine, including single cell and spatial omics.",
  origin: "https://mdx4.rdsx.dev",
  keywords: [
    "Next.js 15",
    "MDX",
    "Velite",
    "Shadcn UI",
    "Documentation",
    "Blog",
    "TypeScript",
    "Tailwind CSS",
    "Tailwind CSS V4",
    "Content Management"
  ],
  og: "https://mdx4.rdsx.dev/og.png",
  creator: {
    name: "rds_agi",
    url: "https://rdsx.dev",
  },
  socials: {
    github: "https://github.com/rudrodip/mdx4",
    x: "https://x.com/rds_agi",
  },
  sidebar: {
    // Master switch for the left sidebar (docs + conference sections).
    // It is only rendered on sections that have subpages to show.
    enabled: true,
  }
}
