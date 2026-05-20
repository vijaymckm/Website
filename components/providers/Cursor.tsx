"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Custom cursor:
 *  - Small dot follows the pointer 1:1
 *  - Larger ring lerps behind with spring physics
 *  - Grows + tints when hovering interactive elements ([data-cursor])
 *  - Disabled on touch devices automatically
 */
export default function Cursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { damping: 28, stiffness: 220, mass: 0.4 });
  const ringY = useSpring(dotY, { damping: 28, stiffness: 220, mass: 0.4 });

  const [variant, setVariant] = useState<"default" | "hover" | "view">("default");
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>("[data-cursor]");
      if (!trigger) {
        setVariant("default");
        setLabel(null);
        return;
      }
      const v = trigger.dataset.cursor as "hover" | "view" | undefined;
      setVariant(v ?? "hover");
      setLabel(trigger.dataset.cursorLabel ?? null);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  const scale = variant === "view" ? 3.4 : variant === "hover" ? 1.8 : 1;

  return (
    <>
      {/* Inner dot */}
      <motion.div
        aria-hidden
        style={{ x: dotX, y: dotY }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>

      {/* Outer ring */}
      <motion.div
        ref={ringRef}
        aria-hidden
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ scale, opacity: variant === "default" ? 0.5 : 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 backdrop-blur-[1px]"
        >
          {variant === "view" && label && (
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
