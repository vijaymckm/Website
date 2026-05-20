"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";
import { site } from "@/content/site";
import MagneticButton from "@/components/ui/MagneticButton";

/**
 * Top navigation.
 *  - Floats over the hero, gains a frosted background after scrolling.
 *  - Mobile menu opens a full-screen overlay with staggered link reveals.
 */
export default function Navigation() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 24);
  });

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-soft",
          scrolled ? "py-3" : "py-5"
        )}
      >
        <div className="container-edge">
          <div
            className={clsx(
              "flex items-center justify-between rounded-full border px-5 py-3 transition-all duration-700 ease-soft md:px-7",
              scrolled
                ? "border-white/10 bg-ink-1/70 backdrop-blur-xl"
                : "border-transparent bg-transparent"
            )}
          >
            {/* Brand */}
            <a
              href="#top"
              data-cursor="hover"
              className="flex items-center gap-2 text-sm font-medium tracking-tight text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-[11px] tracking-wider">
                {site.brand.short}
              </span>
              <span className="hidden sm:inline">{site.brand.name}</span>
            </a>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 md:flex">
              {site.navigation.map((item) => (
                <MagneticButton key={item.href} strength={0.25}>
                  <a
                    href={item.href}
                    data-cursor="hover"
                    className="rounded-full px-4 py-2 text-[13px] uppercase tracking-[0.18em] text-mist transition-colors duration-500 hover:text-white"
                  >
                    {item.label}
                  </a>
                </MagneticButton>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <MagneticButton strength={0.3}>
                <a href="#cta" data-cursor="hover" className="btn-solid">
                  Start a project
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M3 11L11 3M11 3H5M11 3V9"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </a>
              </MagneticButton>
            </div>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.18em] md:hidden"
              aria-label="Open menu"
            >
              Menu
              <span className="flex flex-col gap-1">
                <span className="block h-px w-4 bg-white" />
                <span className="block h-px w-4 bg-white" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <motion.div
        initial={false}
        animate={open ? { y: 0 } : { y: "-100%" }}
        transition={{ duration: 0.7, ease: [0.83, 0, 0.17, 1] }}
        className="fixed inset-0 z-[60] flex flex-col bg-ink-0 md:hidden"
      >
        <div className="container-edge flex items-center justify-between py-6">
          <span className="text-sm tracking-tight">{site.brand.name}</span>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.18em]"
          >
            Close
          </button>
        </div>
        <nav className="container-edge mt-12 flex flex-1 flex-col gap-2">
          {site.navigation.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              initial={{ y: 60, opacity: 0 }}
              animate={open ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
              transition={{
                delay: open ? 0.15 + i * 0.06 : 0,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="display border-b border-white/10 py-6 text-display-sm text-white"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
        <div className="container-edge pb-12 text-xs uppercase tracking-[0.22em] text-mist">
          {site.brand.location} — {site.brand.email}
        </div>
      </motion.div>
    </>
  );
}
