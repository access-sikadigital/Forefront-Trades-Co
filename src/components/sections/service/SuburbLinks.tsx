import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { SuburbService } from "@/content/suburb-local";
import { serviceLabel, suburbName, suburbPages } from "@/content/suburbs";

/** Plain text link style for the SEO link lists (CTA cut-down, 11 Dec 2026: links, not buttons or chips). */
export const plainLink = "text-purple underline decoration-purple/25 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange";

/**
 * From a pillar page to its suburb pages (Page Blueprint §6: links down to the suburbs).
 * Kept for SEO, but set as a quiet list of text links so it doesn't compete with "Book a free consultation".
 */
export function SuburbLinks({ service }: { service: SuburbService }) {
  const pages = suburbPages.filter((p) => p.service === service).sort((a, b) => suburbName(a.suburb).localeCompare(suburbName(b.suburb)));
  if (!pages.length) return null;
  return (
    <section className="relative border-t border-purple/10 bg-cream-50 py-12 lg:py-14">
      <div className="container-x">
        <Reveal>
          <Eyebrow>By suburb</Eyebrow>
          <p className="mt-4 text-base text-ink/70">
            {serviceLabel[service]} in {pages.length} suburbs across Melbourne&rsquo;s inner west and north.{" "}
            <Link href="/areas/" className={plainLink}>
              See all areas
            </Link>
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-base">
            {pages.map((p) => (
              <li key={p.path}>
                <Link href={p.path} className={plainLink}>
                  {suburbName(p.suburb)}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
