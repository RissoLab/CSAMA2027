const FACULTY = [
  {
    name: "Vince Carey",
    affiliation: "Harvard Medical School",
    photo: "/images/faculty/carey.jpeg",
  },
  {
    name: "Helena Crowell",
    affiliation: "CNAG Barcelona",
    photo: "/images/faculty/crowell.jpeg",
  },
  {
    name: "Laurent Gatto",
    affiliation: "UC Louvain",
    photo: "/images/faculty/gatto.jpg",
  },
  {
    name: "Wolfgang Huber",
    affiliation: "EMBL",
    photo: "/images/faculty/huber.jpg",
  },
  {
    name: "Katharina Imkeller",
    affiliation: "Goethe University, University Hospital Frankfurt",
    photo: "/images/faculty/imkeller.jpg",
  },
  {
    name: "Johannes Rainer",
    affiliation: "Eurac Research",
    photo: "/images/faculty/rainer.jpeg",
  },
  {
    name: "Davide Risso",
    affiliation: "University of Padova",
    photo: "/images/faculty/risso.jpeg",
  },
  {
    name: "Charlotte Soneson",
    affiliation: "Friedrich Miescher Institute for Biomedical Research",
    photo: "/images/faculty/soneson.jpg",
  },
  {
    name: "Ilaria Billato",
    affiliation: "University of Padova",
    photo: "/images/faculty/billato.jpg",
  },
  {
    name: "Hugo Gruson",
    affiliation: "EMBL",
    photo: "/images/faculty/gruson.jpg",
  },
  {
    name: "Daria Lazic",
    affiliation: "EMBL",
    photo: "/images/faculty/lazic.jpg",
  },
];

const COLLABORATORS = [
  {
    name: "Bioconductor",
    url: "https://bioconductor.org/",
    logo: "/images/bioconductor_logo_cmyk.jpg",
  },
  {
    name: "Department of Statistical Sciences, University of Padova",
    url: "https://www.stat.unipd.it/en",
    logo: "/images/stat_unipd_logo.jpg",
  },
  {
    name: "University of Padova",
    url: "https://www.unipd.it/en",
    logo: "/images/UNIPD_logo.png",
  },
  {
    name: "EMBL",
    url: "https://www.embl.org/",
    logo: "/images/EMBL_logo.png",
  },
];

export default function Home() {
  return (
    <main className="w-full flex-1 flex flex-col">
      {/* Hero: full-width banner with the 2026 home background image,
          text centered on top (white, with a light overlay for readability). */}
      <section className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px] bg-[url(/images/home-banner.jpeg)] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/30" aria-hidden />
        <div className="relative flex h-full flex-col items-center justify-center gap-4 px-4 text-center text-white">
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
      </section>

      <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col items-center gap-16 px-4 pt-16 pb-16">

        {/* Overview */}
        <section className="max-w-3xl text-center space-y-4">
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
                  className="h-10 sm:h-12 w-auto"
                />
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
