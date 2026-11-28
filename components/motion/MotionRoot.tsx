"use client";

import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Starts smooth scroll and the scroll effects after the page has hydrated, and again for
// every page the visitor navigates to. The engine (GSAP, ScrollTrigger, Lenis) is a
// separate chunk, so none of it sits in the way of the first paint.
export default function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;

    import("./engine").then(({ mountPage }) => {
      if (!cancelled) stop = mountPage();
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [pathname]);

  return <div className="scroll-progress" data-scroll-progress aria-hidden="true" />;
}
