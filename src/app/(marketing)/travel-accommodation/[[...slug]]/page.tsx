import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "#site/content";
import Balancer from "react-wrap-balancer";
import { MDXContentRenderer } from "@/components/mdx/mdx-content-renderer";
import { DashboardTableOfContents } from "@/components/mdx/toc";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

const SECTION = "travel-accommodation";

type Props = { params: Promise<{ slug: string[] }> };

function findPage(slug: string[] | undefined) {
  const key = [SECTION, ...(slug ?? [])].filter(Boolean).join("/");
  return pages.find((p) => p.slug === key && p.published) ?? null;
}

export function generateStaticParams() {
  const slugs = pages
    .filter(
      (p) =>
        p.published &&
        (p.slug === SECTION || p.slug.startsWith(`${SECTION}/`))
    )
    .map((p) => p.slug.split("/").slice(1));
  // `output: export` requires at least one static path per dynamic route:
  // when no page of the section is published yet, still export the section
  // index (it renders the site 404 page).
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: [] }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  return {
    title: `${page.title} - ${siteConfig.name}`,
    description: page.description,
  };
}

export default async function Page({ params }: Props) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  // "On this page" column, same as the docs pages: shown when the page has
  // toc enabled and there are headings to list.
  const showToc = page.toc.visible && page.toc.content.length > 0;

  return (
    <main
      className={cn(
        "relative p-2 md:p-4 lg:py-6 lg:px-8 lg:gap-10",
        showToc && "xl:grid xl:grid-cols-[1fr_200px]"
      )}
    >
      <div className="w-full mx-auto min-w-0">
        {/* Spacer with the exact height of the docs breadcrumb (h-5 + mb-4),
            so the content starts at the same vertical position as the docs
            pages, which show a breadcrumb on top. */}
        <div className="mb-4 h-5" aria-hidden />
        <div className="space-y-2">
          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight font-heading">
            {page.title}
          </h1>
          <p className="text-base text-muted-foreground">
            <Balancer>{page.description}</Balancer>
          </p>
        </div>
        <div className="pb-12 pt-8">
          <MDXContentRenderer code={page.body} />
        </div>
      </div>
      {showToc && (
        <div className="hidden text-sm xl:block">
          <div className="sticky top-28 -mt-10 h-[calc(100vh-7rem)] pt-4">
            <DashboardTableOfContents toc={page.toc.content} />
          </div>
        </div>
      )}
    </main>
  );
}
