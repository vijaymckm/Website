"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * Process — sticky list with vertical step ticker.
 * The left column stays sticky with the active step indicator;
 * right column scrolls steps individually. Each step blur-reveals.
 */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 30%", "end 70%"],
  });
  const indicatorY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `${(site.process.length - 1) * 100}%`]
  );
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={ref}
      className="relative bg-ink-1 py-32 md:py-48"
    >
      <div className="container-edge">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
          {/* Sticky left col */}
          <div className="md:col-span-5">
            <div className="sticky top-32">
              <RevealBlur>
                <p className="eyebrow">Process — 04</p>
              </RevealBlur>
              <RevealText
                as="h2"
                text="A calm, repeatable way of working."
                className="display mt-6 text-display-sm text-white md:text-display-md"
                stagger={0.04}
              />
              <RevealBlur delay={0.15}>
                <p className="mt-8 max-w-md text-base leading-relaxed text-mist md:text-lg">
                  Five stages, refined over years of agency and in-house work.
                  Lightweight where it can be, deep where it has to be.
                </p>
              </RevealBlur>

              {/* Vertical progress rail (desktop) */}
              <div className="relative mt-12 hidden h-64 w-px overflow-hidden bg-white/10 md:block">
                <motion.div
                  style={{ scaleY: lineScale, transformOrigin: "0% 0%" }}
                  className="absolute inset-0 bg-white"
                />
                <motion.div
                  style={{ y: indicatorY }}
                  className="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-white"
                />
              </div>
            </div>
          </div>

          {/* Step list */}
          <div className="md:col-span-7">
            <ul className="flex flex-col">
              {site.process.map((step, i) => (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid grid-cols-12 items-start gap-6 border-t border-white/10 py-10 md:py-14"
                >
                  <span className="col-span-2 font-mono text-xs text-mist md:text-sm">
                    {step.number}
                  </span>
                  <div className="col-span-10">
                    <h3 className="display text-3xl text-white md:text-4xl lg:text-5xl">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-md text-mist md:text-lg">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
