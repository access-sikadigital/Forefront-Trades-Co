"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackMeta } from "@/lib/analytics";

/**
 * The pixel snippet sends PageView on the first load only. Client-side navigation
 * doesn't reload the page, so send PageView on each later route change.
 */
export function MetaPageViews() {
  const pathname = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackMeta("PageView");
  }, [pathname]);
  return null;
}
