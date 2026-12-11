import { FinalCta } from "@/components/sections/home/FinalCta";
import { Testimonial } from "@/components/sections/home/Testimonial";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { commonFaqs } from "@/content/pricing";

type Faq = { q: string; a: string };

/**
 * The close of every page, in one fixed order (client, 1 Dec call): client video
 * reviews, then questions, then the enquiry form. Pages only choose their FAQs.
 */
export function PageClose({
  faqs,
  path,
  faqTitle,
  showServices,
  ctaText,
  showFaqs = true,
  showCta = true,
  exitLinks = true,
}: {
  faqs?: Faq[];
  path?: string;
  faqTitle?: string;
  showServices?: boolean;
  ctaText?: string;
  /** Off only where the page body is already the FAQ list (/faqs/). */
  showFaqs?: boolean;
  /** Off only where the enquiry form is already the top of the page (/contact/, /book-a-consultation/). */
  showCta?: boolean;
  /** Off on the booking page: no review or service links leading away from the form. */
  exitLinks?: boolean;
}) {
  const list = faqs?.length ? faqs : commonFaqs;
  return (
    <>
      <Testimonial exitLinks={exitLinks} />
      {showFaqs && <FaqSection faqs={list} path={path} title={faqTitle} showServices={exitLinks && showServices} />}
      {showCta && <FinalCta text={ctaText} />}
    </>
  );
}
