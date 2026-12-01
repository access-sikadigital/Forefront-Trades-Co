import { Reveal } from "@/components/motion/Reveal";
import { Logomark } from "@/components/ui/Logomark";
import { Photo } from "@/components/ui/Photo";
import { instagram } from "@/content/instagram";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Instagram showcase: profile line, 8 square tiles linking to posts, follow button. */
export function InstagramGrid() {
  return (
    <section className="relative bg-cream-50 py-section">
      <div className="container-x">
        <Reveal className="flex items-center gap-4 sm:gap-5">
          <a href={instagram.url} target="_blank" rel="noopener" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-purple sm:size-16" aria-label={`@${instagram.handle} on Instagram`}>
            <Logomark className="size-7 text-orange sm:size-8" />
          </a>
          <div className="min-w-0">
            <a href={instagram.url} target="_blank" rel="noopener" className="font-display text-lg font-semibold text-purple hover:text-orange sm:text-xl">
              @{instagram.handle}
            </a>
            <p className="mt-0.5 text-sm text-ink/70 sm:text-base">{instagram.bio}</p>
          </div>
        </Reveal>

        <Reveal as="ul" stagger={0.04} className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:mt-10 lg:grid-cols-4">
          {instagram.posts.map((post) => (
            <li key={post.href}>
              <a href={post.href} target="_blank" rel="noopener" className="group relative block aspect-square overflow-hidden rounded-[4px]" aria-label={`${post.image.alt} (opens Instagram)`}>
                <Photo src={post.image.src} alt={post.image.alt} frame={1} vw={{ desktop: 23, mobile: 48 }} className="transition-transform duration-700 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-purple/0 text-white opacity-0 transition-all duration-300 group-hover:bg-purple/40 group-hover:opacity-100">
                  <InstagramIcon className="size-8" />
                </span>
              </a>
            </li>
          ))}
        </Reveal>

        <Reveal className="mt-8 flex justify-center">
          <a href={instagram.url} target="_blank" rel="noopener" className="label inline-flex h-12 items-center gap-2.5 rounded-[3px] bg-purple px-6 !text-[0.75rem] !tracking-[0.14em] text-white transition-colors hover:bg-orange">
            <InstagramIcon className="size-4" />
            Follow on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
