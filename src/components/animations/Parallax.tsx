"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; distance?: number };

/** Desloca o conteúdo alguns pixels a mais ou a menos que a rolagem. */
export function Parallax({ children, className, distance = 40 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full" style={{ y: reduced ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}
