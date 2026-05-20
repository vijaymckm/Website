"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * About — large editorial statement with stats grid.
 * The big statement is rendered word-by-word for an editorial feel,
 * with body copy + stats blur-revealing on scroll.
 */
export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yMark = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden bg-ink-0 py-32 md:py-48"
    >
      {/* Faint mark in background */}
      <motion.div
        aria-hidden
        style={{ y: yMark }}
        className="pointer-events-none absolute -right-10 top-10 select-none text-[20vw] font-medium leading-none tracking-[-0.04em] text-white/[0.025] md:-right-20"
      >
        2021
      </motion.div>

      <div className="container-edge relative">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <RevealBlur>
              <p className="eyebrow">{site.about.eyebrow}</p>
            </RevealBlur>
          </div>
          <div className="md:col-span-9">
            <RevealText
              as="h2"
              text={site.about.statement}
              className="display text-display-sm text-white md:text-display-md"
              stagger={0.025}
              duration={0.9}
            />
          </div>
        </div>

        {/* Body paragraphs */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-3" />
          <div className="md:col-span-5">
            {site.about.paragraphs.map((p, i) => (
              <RevealBlur key={i} delay={i * 0.08}>
                <p className="mb-6 text-base leading-relaxed text-mist md:text-lg">
                  {p}
                </p>
              </RevealBlur>
            ))}
          </div>
          <div className="md:col-span-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10">
              {site.about.stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{
                    delay: 0.1 + i * 0.07,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-t border-white/10 pt-4"
                >
                  <p className="display text-3xl text-white md:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-mist">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
