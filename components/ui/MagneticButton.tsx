"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";
import clsx from "clsx";

/**
 * Magnetic button — pulls toward the cursor when nearby.
 * Wraps any child element. Used for primary CTAs and nav items
 * to give the page that "premium" pull-into-cursor feel.
 */
export default function MagneticButton({
  children,
  className,
  strength = 0.35,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "div" | "span" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 18, stiffness: 220, mass: 0.4 });
  const sy = useSpring(y, { damping: 18, stiffness: 220, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Comp = motion[Tag] as typeof motion.div;

  return (
    <Comp
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className={clsx("inline-flex", className)}
    >
      {children}
    </Comp>
  );
}
