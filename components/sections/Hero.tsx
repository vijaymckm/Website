"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";
import Marquee from "@/components/ui/Marquee";
import MagneticButton from "@/components/ui/MagneticButton";

/**
 * Hero — opening cinematic statement.
 *  - Ambient gradient + grain background
 *  - Headline word-reveal staggered after the loader exits (~delay 2.5s)
 *  - Hero block parallaxes upward as user scrolls
 *  - Service marquee anchors the bottom
 */
export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(12px)"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink-0"
    >
      {/* Ambient orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[55vw] w-[55vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grain"
      />

      <motion.div
        style={{ y, opacity, filter: blur }}
        className="container-edge relative z-10 flex flex-1 flex-col justify-center pt-32 md:pt-40"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between"
        >
          <span className="eyebrow">{site.hero.eyebrow}</span>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-mist md:inline">
            Est. {site.brand.founded} — {site.brand.location}
          </span>
        </motion.div>

        {/* Headline */}
        <RevealText
          as="h1"
          text={site.hero.headline}
          className="display mt-8 text-display-lg text-white md:mt-10 md:text-display-xl"
          delay={2.7}
          stagger={0.06}
          duration={1.05}
        />

        {/* Sub copy + CTAs */}
        <div className="mt-10 grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <RevealBlur delay={3.4} className="md:col-span-6 lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-mist md:text-lg">
              {site.hero.subline}
            </p>
          </RevealBlur>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 md:col-span-6 md:col-start-8 lg:col-span-5 lg:col-start-9 md:justify-end"
          >
            <MagneticButton strength={0.3}>
              <a
                href={site.hero.primaryCta.href}
                data-cursor="hover"
                className="btn-solid"
              >
                {site.hero.primaryCta.label}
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
                href={site.hero.secondaryCta.href}
                data-cursor="hover"
                className="btn-pill"
              >
                {site.hero.secondaryCta.label}
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.8, duration: 0.8 }}
        className="absolute bottom-24 left-6 z-10 hidden flex-col items-center gap-3 md:left-10 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] text-mist">
          Scroll
        </span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-white"
            animate={{ y: ["-100%", "100%"] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: [0.65, 0, 0.35, 1],
            }}
          />
        </span>
      </motion.div>

      {/* Service marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.9, duration: 0.9 }}
        className="relative z-10 border-y border-white/10 bg-ink-0/60 py-6 backdrop-blur"
      >
        <Marquee speed={48}>
          {site.hero.marquee.map((item, i) => (
            <div
              key={`${item}-${i}`}
              className="flex items-center gap-16 text-mist"
            >
              <span className="display text-2xl tracking-tight md:text-3xl">
                {item}
              </span>
              <span className="text-white/30">✺</span>
            </div>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
