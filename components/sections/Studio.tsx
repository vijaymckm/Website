"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * Studio Experience — editorial collage with layered parallax.
 * Four frames at varying sizes/positions, each with its own scroll
 * parallax offset. Captions blur-reveal underneath.
 */
export default function Studio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Different offsets per frame for layered parallax
  const y1 = useTransform(scrollYProgress, [0, 1], ["12%", "-18%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-8%", "14%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["18%", "-10%"]);
  const y4 = useTransform(scrollYProgress, [0, 1], ["-12%", "20%"]);
  const offsets = [y1, y2, y3, y4];

  return (
    <section
      id="studio"
      ref={ref}
      className="relative overflow-hidden bg-ink-0 py-32 md:py-48"
    >
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <RevealBlur>
              <p className="eyebrow">{site.studio.eyebrow} — 05</p>
            </RevealBlur>
            <RevealText
              as="h2"
              text={site.studio.title}
              className="display mt-6 text-display-sm text-white md:text-display-md"
              stagger={0.04}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <RevealBlur delay={0.1}>
              <p className="text-base leading-relaxed text-mist">
                {site.studio.body}
              </p>
            </RevealBlur>
          </div>
        </div>

        {/* Collage */}
        <div className="mt-20 grid grid-cols-12 gap-4 md:gap-6">
          {site.studio.frames.map((frame, i) => {
            // Layout positions (col-span / row offsets) chosen for visual balance
            const layouts = [
              "col-span-7 md:col-span-5 aspect-[3/4]",
              "col-span-5 md:col-span-7 aspect-[4/3] md:translate-y-12",
              "col-span-5 md:col-span-4 aspect-[3/4] md:-translate-y-6",
              "col-span-7 md:col-span-8 aspect-[16/10] md:translate-y-8",
            ];
            return (
              <motion.figure
                key={frame.image}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 1,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${layouts[i]}`}
              >
                <motion.img
                  src={frame.image}
                  alt={frame.caption}
                  style={{ y: offsets[i] }}
                  className="absolute inset-0 h-[120%] w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <figcaption className="absolute bottom-4 left-4 text-[11px] uppercase tracking-[0.22em] text-white">
                  {frame.caption}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
