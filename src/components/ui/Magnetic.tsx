"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { MAGNETIC_RANGE, spring } from "@/lib/motion";

/**
 * Makes its child lean a few pixels towards the pointer and press in on tap.
 * Off for touch pointers and for visitors who prefer reduced motion.
 */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring.magnetic);
  const springY = useSpring(y, spring.magnetic);

  function follow(event: PointerEvent<HTMLSpanElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - box.left) / box.width - 0.5) * 2 * MAGNETIC_RANGE);
    y.set(((event.clientY - box.top) / box.height - 0.5) * 2 * MAGNETIC_RANGE);
  }

  function release() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      className={className ?? "inline-flex"}
      style={{ x: springX, y: springY }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      onPointerMove={follow}
      onPointerLeave={release}
    >
      {children}
    </motion.span>
  );
}
