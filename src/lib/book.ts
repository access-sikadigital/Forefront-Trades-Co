"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** The one label for every booking button on the site (CTA cut-down, approved 11 Dec 2026). */
export const BOOK_LABEL = "Book a free consultation";
export const BOOK_PAGE = "/book-a-consultation/";
/** Id of the enquiry form on the current page: FinalCta, the booking/contact form, or a landing page's hero form. */
export const FORM_ID = "enquire";

/**
 * Where a booking button should go: this page's own enquiry form when it has one,
 * otherwise the booking page. Renders the booking page link first (server HTML, no JS)
 * and switches to the on-page form once mounted.
 */
export function useBookHref() {
  const pathname = usePathname();
  const [href, setHref] = useState(BOOK_PAGE);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- depends on the rendered DOM of the new route
    setHref(document.getElementById(FORM_ID) ? `#${FORM_ID}` : BOOK_PAGE);
  }, [pathname]);
  return href;
}
