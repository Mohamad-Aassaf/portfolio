"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";

/** Linha da trajetória, que se acende conforme a rolagem. */
export function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <div ref={ref} aria-hidden className="absolute inset-y-0 left-0 w-px bg-line md:left-1/3">
      <motion.div
        className="h-full origin-top bg-linear-to-b from-blue to-sky"
        style={{ scaleY: reduced ? 1 : scrollYProgress }}
      />
    </div>
  );
}
