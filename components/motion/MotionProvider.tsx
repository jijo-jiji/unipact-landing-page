"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

// Motion's features load on demand, after the page is interactive. Components use the
// slim `m` element (never `motion`), and `strict` makes a stray `motion` import an error.
// reducedMotion="user" turns off transform and layout animation for people who ask for it.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={() => import("./features").then((module) => module.default)} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
