"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * Testimonials — auto-cycling editorial quote carousel.
 * Quote crossfades / blur-reveals on rotation. Manual nav via dots.
 * Auto-advance pauses on hover.
 */
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = site.testimonials.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % total);
    }, 5500);
    return () => clearInterval(id);
  }, [paused, total]);

  const t = site.testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-ink-1 py-32 md:py-48"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <RevealBlur>
              <p className="eyebrow">Testimonials — 06</p>
            </RevealBlur>
            <RevealText
              as="h2"
              text="Words from people we've shipped with."
              className="display mt-6 text-display-sm text-white md:text-display-md"
              stagger={0.04}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:text-right">
            <RevealBlur delay={0.1}>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-mist">
                0{active + 1} — 0{total}
              </p>
            </RevealBlur>
          </div>
        </div>

        {/* Quote */}
        <div className="relative mt-20 min-h-[28rem] md:min-h-[24rem]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              initial={{ opacity: 0, y: 32, filter: "blur(14px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, filter: "blur(14px)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-12 md:grid-cols-12"
            >
              <div className="md:col-span-1">
                <span className="display text-7xl leading-none text-white/30">
                  &ldquo;
                </span>
              </div>
              <div className="md:col-span-10">
                <p className="display text-3xl leading-tight text-white md:text-5xl lg:text-6xl">
                  {t.quote}
                </p>
                <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs">
                    {t.author
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm text-white">{t.author}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-mist">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-8">
          <div className="flex items-center gap-3">
            {site.testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className="group relative h-1 w-10 overflow-hidden bg-white/10"
              >
                <motion.span
                  initial={false}
                  animate={{ scaleX: i === active ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 origin-left bg-white"
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActive((a) => (a - 1 + total) % total)}
              data-cursor="hover"
              aria-label="Previous"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors duration-500 hover:border-white/40"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M9 11L5 7L9 3"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              onClick={() => setActive((a) => (a + 1) % total)}
              data-cursor="hover"
              aria-label="Next"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors duration-500 hover:border-white/40"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M5 3L9 7L5 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
