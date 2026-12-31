import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "CSAMA 2027",
  title: "CSAMA 2027 - Biological Data Science",
  description:
    "The one-week intensive summer school Biological Data Science teaches advanced computational analyses of modern molecular data types in biology and biomedicine, including single cell and spatial omics.",
  origin: "https://csama2027.bioconductor.eu",
  keywords: [
    "CSAMA 2027",
    "summer school",
    "biological data science",
    "single-cell",
    "spatial omics",
    "Bioconductor",
    "University of Padova"
  ],
  // Resolved against `origin` via metadataBase (see app/layout.tsx)
  og: "/og.png",
  sidebar: {
    // Master switch for the left sidebar (docs + conference sections).
    // It is only rendered on sections that have subpages to show.
    enabled: true,
  }
}
