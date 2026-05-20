"use client";

import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * Services — large hover-driven list.
 * Each row is a service. On hover (desktop), a preview card follows the
 * cursor and shows the service number + title in a high-contrast plate.
 * Premium agency staple — clean and tactile.
 */

const previewSeeds = [
  "https://picsum.photos/seed/jas-svc-01/720/520",
  "https://picsum.photos/seed/jas-svc-02/720/520",
  "https://picsum.photos/seed/jas-svc-03/720/520",
  "https://picsum.photos/seed/jas-svc-04/720/520",
  "https://picsum.photos/seed/jas-svc-05/720/520",
  "https://picsum.photos/seed/jas-svc-06/720/520",
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { damping: 22, stiffness: 240, mass: 0.5 });
  const sy = useSpring(my, { damping: 22, stiffness: 240, mass: 0.5 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-ink-0 py-32 md:py-48"
    >
      <div className="container-edge">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <RevealBlur>
              <p className="eyebrow">Services — 02</p>
            </RevealBlur>
            <RevealText
              as="h2"
              text="What we make, end to end."
              className="display mt-6 text-display-sm text-white md:text-display-md"
              stagger={0.05}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <RevealBlur delay={0.15}>
              <p className="text-base leading-relaxed text-mist">
                Six disciplines, one team. We pick the smallest set that solves
                the brief — then go deeper than most agencies are willing to.
              </p>
            </RevealBlur>
          </div>
        </div>

        {/* List */}
        <div
          ref={ref}
          onMouseMove={onMove}
          className="relative mt-20 border-t border-white/10"
        >
          {site.services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{
                delay: i * 0.04,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              data-cursor="view"
              data-cursor-label="View"
              className="group relative flex cursor-pointer items-center justify-between gap-6 border-b border-white/10 py-8 transition-colors duration-500 hover:bg-white/[0.02] md:py-10"
            >
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="font-mono text-xs text-mist md:text-sm">
                  {s.number}
                </span>
                <h3 className="display text-3xl tracking-tight text-white transition-transform duration-700 ease-soft group-hover:translate-x-2 md:text-5xl lg:text-6xl">
                  {s.title}
                </h3>
              </div>

              <div className="hidden max-w-md text-right md:block">
                <p className="text-sm text-mist transition-colors duration-500 group-hover:text-white/80">
                  {s.blurb}
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-mist/70">
                  {s.deliverables.join(" · ")}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Floating preview (desktop) */}
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  x: sx,
                  y: sy,
                  translateX: "-50%",
                  translateY: "-50%",
                }}
                className="pointer-events-none absolute left-0 top-0 z-20 hidden h-64 w-96 overflow-hidden rounded-2xl border border-white/10 shadow-2xl md:block"
              >
                <img
                  src={previewSeeds[active % previewSeeds.length]}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <span className="text-sm tracking-tight">
                    {site.services[active].title}
                  </span>
                  <span className="font-mono text-xs">
                    {site.services[active].number}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
