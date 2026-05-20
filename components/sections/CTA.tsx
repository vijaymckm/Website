"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";
import MagneticButton from "@/components/ui/MagneticButton";

/**
 * CTA — closing cinematic statement.
 * Big editorial headline, two CTAs, and a slow ambient gradient that
 * parallaxes as the section enters/leaves the viewport.
 */
export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.1]);

  return (
    <section
      id="cta"
      ref={ref}
      className="relative overflow-hidden bg-ink-0 py-32 md:py-48"
    >
      {/* Ambient orb */}
      <motion.div
        aria-hidden
        style={{ y: orbY, scale: orbScale }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[60vw] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[140px]"
      />

      <div className="container-edge relative">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <RevealBlur>
              <p className="eyebrow">{site.cta.eyebrow} — 07</p>
            </RevealBlur>
          </div>
          <div className="md:col-span-9">
            <RevealText
              as="h2"
              text={site.cta.headline}
              className="display text-display-md text-white md:text-display-lg"
              stagger={0.05}
              duration={1.05}
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-3" />
          <div className="md:col-span-5">
            <RevealBlur delay={0.15}>
              <p className="text-lg leading-relaxed text-mist">{site.cta.body}</p>
            </RevealBlur>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 md:col-span-4 md:justify-end"
          >
            <MagneticButton strength={0.3}>
              <a
                href={site.cta.primary.href}
                data-cursor="hover"
                className="btn-solid"
              >
                {site.cta.primary.label}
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
            <MagneticButton strength={0.25}>
              <a
                href={site.cta.secondary.href}
                data-cursor="hover"
                className="btn-pill"
              >
                {site.cta.secondary.label}
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
