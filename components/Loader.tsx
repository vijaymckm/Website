"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/**
 * Loader screen — appears once on first paint.
 * Counter animates 00 → 100 while the brand mark blur-reveals.
 * Two stacked panels then slide up to reveal the page.
 */
export default function Loader({ onDone }: { onDone?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // ease-out-expo for a punchy finish
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setHidden(true);
          onDone?.();
        }, 320);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          {/* Top panel */}
          <motion.div
            className="flex-1 bg-ink-0"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1] }}
          />
          {/* Center bar with copy */}
          <motion.div
            className="absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-6 md:px-14"
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
          >
            <div className="flex items-end justify-between gap-6">
              <motion.h1
                initial={{ opacity: 0, filter: "blur(14px)", y: 24 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="display text-display-md text-white"
              >
                {site.loader.name}
              </motion.h1>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="font-mono text-sm tabular-nums text-mist md:text-base"
              >
                {String(progress).padStart(3, "0")}
              </motion.span>
            </div>
            <div className="mt-6 h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-mist">
              <span>{site.loader.tagline}</span>
              <span>{site.brand.location}</span>
            </div>
          </motion.div>

          {/* Bottom panel */}
          <motion.div
            className="flex-1 bg-ink-0"
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 1.1, ease: [0.83, 0, 0.17, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
