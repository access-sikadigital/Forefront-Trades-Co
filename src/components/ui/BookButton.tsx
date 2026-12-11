"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { BOOK_LABEL, useBookHref } from "@/lib/book";

/** The site's one primary action: scrolls to this page's enquiry form, or opens the booking page. */
export function BookButton(props: Omit<ComponentProps<typeof Button>, "href" | "children">) {
  const href = useBookHref();
  return (
    <Button {...props} href={href}>
      {BOOK_LABEL}
    </Button>
  );
}
