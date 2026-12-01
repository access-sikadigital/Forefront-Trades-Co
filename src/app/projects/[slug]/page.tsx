import type { Metadata } from "next";
import { CopySections } from "@/components/sections/shared/CopySections";
import { PageClose } from "@/components/sections/shared/PageClose";
import { copyFor } from "@/content/page-copy";
import { withCopyMeta } from "@/lib/copy-meta";
import { notFound } from "next/navigation";
import { BeforeAfterPairs, ProjectGallery, ProjectStory, ProjectVideo, RelatedServices } from "@/components/sections/projects/ProjectSections";
import { PageHero } from "@/components/sections/shared/PageHero";
import { projectBySlug, publicProjects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicProjects.map((pr) => ({ slug: pr.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const pr = projectBySlug((await props.params).slug);
  if (!pr) return {};
  const path = `/projects/${pr.slug}/`;
  return withCopyMeta(path, {
    title: pr.title,
    description: `${pr.summary} ${pr.scope.replace(/ · /g, ", ")} in ${pr.suburb}, by Forefront Trades Co.`,
    alternates: { canonical: path },
    openGraph: { url: path, images: [{ url: pr.cover.src, alt: pr.cover.alt }] },
  });
}

/** "Full renovation · Extension · Pool" → "Full renovation, extension and pool". */
function scopeSentence(scope: string) {
  const parts = scope.split(" · ").map((x, i) => (i === 0 ? x : x.toLowerCase()));
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
}

/** Case study: hero, what was built, before/after, gallery, related services, then the offer. */
export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const pr = projectBySlug((await props.params).slug);
  if (!pr) notFound();
  const copy = copyFor(`/projects/${pr.slug}/`);
  return (
    <>
      <PageHero hero={{ h1: `${scopeSentence(pr.scope)} in ${pr.suburb}`, title: [copy?.h1 ?? pr.title], intro: copy ? copy.intro.join(" ") : pr.summary, image: pr.cover, facts: pr.facts }} />
      {copy ? <CopySections sections={copy.sections} /> : <ProjectStory project={pr} />}
      {pr.video && <ProjectVideo video={pr.video} quote={pr.quote} />}
      {pr.beforeAfter && <BeforeAfterPairs pairs={pr.beforeAfter} />}
      {pr.gallery.length > 0 && <ProjectGallery images={pr.gallery} suburb={pr.suburb} />}
      <RelatedServices hrefs={pr.services} />
      <PageClose faqs={copy?.faqs} ctaText={copy?.cta?.text} />
    </>
  );
}
