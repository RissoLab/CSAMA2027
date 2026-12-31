import { ChevronDown } from "lucide-react";

const FACULTY = [
  {
    name: "Vince Carey",
    affiliation: "Harvard Medical School",
    photo: "/images/faculty/carey.webp",
  },
  {
    name: "Helena Crowell",
    affiliation: "CNAG Barcelona",
    photo: "/images/faculty/crowell.webp",
  },
  {
    name: "Laurent Gatto",
    affiliation: "UC Louvain",
    photo: "/images/faculty/gatto.webp",
  },
  {
    name: "Wolfgang Huber",
    affiliation: "EMBL",
    photo: "/images/faculty/huber.webp",
  },
  {
    name: "Katharina Imkeller",
    affiliation: "Goethe University, University Hospital Frankfurt",
    photo: "/images/faculty/imkeller.webp",
  },
  {
    name: "Johannes Rainer",
    affiliation: "Eurac Research",
    photo: "/images/faculty/rainer.webp",
  },
  {
    name: "Davide Risso",
    affiliation: "University of Padova",
    photo: "/images/faculty/risso.webp",
  },
  {
    name: "Charlotte Soneson",
    affiliation: "Friedrich Miescher Institute for Biomedical Research",
    photo: "/images/faculty/soneson.webp",
  },
  {
    name: "Ilaria Billato",
    affiliation: "University of Padova",
    photo: "/images/faculty/billato.webp",
  },
  {
    name: "Hugo Gruson",
    affiliation: "EMBL",
    photo: "/images/faculty/gruson.webp",
  },
  {
    name: "Daria Lazic",
    affiliation: "EMBL",
    photo: "/images/faculty/lazic.webp",
  },
];

// `logoDark` (optional): transparent variant recolored for the dark theme
// (the light/dark swap happens in the Collaborators section below).
const COLLABORATORS = [
  {
    name: "Bioconductor",
    url: "https://bioconductor.org/",
    logo: "/images/bioconductor_logo.webp",
    // Dark variant: only the near-black wordmark is white, the teal/green
    // artwork is untouched (same canvas size -> no layout shift on toggle).
    logoDark: "/images/bioconductor_logo_dark.webp",
  },
  {
    name: "Department of Statistical Sciences, University of Padova",
    url: "https://www.stat.unipd.it/en",
    logo: "/images/stat_unipd_logo.webp",
    logoDark: "/images/stat_unipd_logo_dark.webp",
  },
  {
    name: "University of Padova",
    url: "https://www.unipd.it/en",
    logo: "/images/UNIPD_logo.webp",
    logoDark: "/images/UNIPD_logo_dark.webp",
  },
  {
    name: "EMBL",
    url: "https://www.embl.org/",
    logo: "/images/EMBL_logo.webp",
    // Dark variant: only the black wordmark (default SVG fill) is white,
    // green/red dots untouched (same canvas size -> no layout shift).
    logoDark: "/images/EMBL_logo_dark.webp",
  },
];

export default function Home() {
  return (
    <main className="w-full flex-1 flex flex-col">
      {/* Hero: the full banner image, starting at the very top of the page.
          From sm up it sits behind the glass header (which covers its top
          7rem); below sm there is no header bar. Its height is locked to the
          viewport: the bottom edge is always at the screen's bottom. On
          resize the image is cropped (object-cover, centered) so its edges
          always reach the top and bottom of the screen. sm:pt-28 keeps the
          text centered in the part visible below the header. */}
      <section className="relative w-full sm:-mt-28">
        <img
          src="/images/home-banner.webp"
          alt=""
          className="block h-svh w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" aria-hidden />
        {/* Extra darkening over the (transparent) header zone only, so the
            white menu text stays readable on the bright parts of the image;
            it fades out before the hero title. */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 to-transparent" aria-hidden />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-white sm:pt-28">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              CSAMA 2027
            </h1>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Biological Data Science
            </h2>
          </div>
          <p className="text-base leading-relaxed sm:text-lg">
            23rd Edition
            <br />
            Bressanone-Brixen, Italy
            <br />
            24-29 May 2027
          </p>
        </div>
        {/* Scroll indicator, anchored to the bottom center of the banner,
            slowly bobbing up and down (slower than the default bounce) */}
        <a
          href="#overview"
          aria-label="Vai a Overview"
          className="absolute inset-x-0 bottom-4 z-10 flex justify-center transition-opacity hover:opacity-70 animate-[bounce_2.5s_ease-in-out_infinite]"
        >
          {/* On-image glass chip (white-based, the backdrop is the photo) */}
          <span className="flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-lg shadow-black/10 backdrop-blur-md">
            <ChevronDown className="h-5 w-5" />
          </span>
        </a>
      </section>

      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col items-center gap-16 px-4 pt-16 pb-16">

        {/* Overview (scroll-mt keeps it below the sticky header on jump) */}
        <section id="overview" className="max-w-3xl text-center space-y-4 scroll-mt-36">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Overview
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            The one-week intensive summer school{" "}
            <strong>Biological Data Science</strong> teaches advanced
            computational analyses of modern molecular data types in biology
            and biomedicine, including single cell and spatial omics. It
            comprises lectures covering underlying theory and concepts,
            practical hands-on exercises, and informal discussion sessions.
            Lecture topics include modern biotechnologies for quantitative
            measurements, statistical analysis, visualisation, and
            computational tools. Hands-on exercises are looking at
            state-of-the-art datasets, using the R / Bioconductor environment.
            At the end of the course, you should be better able to design,
            implement and interpret analyses on your own (multi-)omic, single
            and/or spatial data, adapt and combine different tools, and make
            informed and scientifically sound choices about analysis
            strategies.
          </p>
        </section>

        {/* Faculty and Teaching Assistants */}
        {/*
        <section className="w-full space-y-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center">
            Faculty and Teaching Assistants
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
            {FACULTY.map((f) => (
              <div
                key={f.name}
                className="flex flex-col items-center gap-2 text-center"
              >
                <img
                  src={f.photo}
                  alt={f.name}
                  width={96}
                  height={96}
                  className="size-24 rounded-full object-cover"
                />
                <p className="font-semibold leading-tight">{f.name}</p>
                <p className="text-sm text-muted-foreground">
                  {f.affiliation}
                </p>
              </div>
            ))}
          </div>
        </section>
        */}
        {/* Collaborators */}
        <section className="space-y-6">
          <p className="text-sm sm:text-base text-muted-foreground text-center">
            Organized in collaboration with
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {COLLABORATORS.map((c) => (
              <a
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                title={c.name}
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  className="h-10 sm:h-12 w-auto dark:hidden"
                />
                {c.logoDark && (
                  <img
                    src={c.logoDark}
                    alt=""
                    aria-hidden
                    className="hidden h-10 sm:h-12 w-auto dark:block"
                  />
                )}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
