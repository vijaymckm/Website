"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";

/**
 * Footer with massive parallax brand mark and link grid.
 * The wordmark scales/translates based on viewport scroll progress.
 */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const markY = useTransform(scrollYProgress, [0, 1], ["10%", "-6%"]);
  const markScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <footer
      ref={ref}
      className="relative overflow-hidden border-t border-white/10 bg-ink-0 pt-24"
    >
      <div className="container-edge">
        {/* Top row */}
        <div className="grid grid-cols-1 gap-12 pb-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Studio — Chennai</p>
            <p className="mt-6 max-w-md text-2xl leading-tight text-white md:text-3xl">
              {site.brand.description}
            </p>
            <a
              href={`mailto:${site.brand.email}`}
              data-cursor="hover"
              className="mt-8 inline-flex items-center gap-3 text-lg text-mist transition-colors duration-500 hover:text-white"
            >
              {site.brand.email}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 11L11 3M11 3H5M11 3V9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            {site.footer.columns.map((col) => (
              <div key={col.title}>
                <p className="text-xs uppercase tracking-[0.22em] text-mist">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        data-cursor="hover"
                        className="text-sm text-white/80 transition-colors duration-300 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Massive parallax mark */}
        <div className="relative -mx-2 select-none overflow-hidden">
          <motion.div
            style={{ y: markY, scale: markScale }}
            className="display whitespace-nowrap text-center text-[clamp(5rem,18vw,16rem)] font-medium leading-[0.85] tracking-[-0.04em] text-white"
          >
            {site.footer.bigMark}
          </motion.div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs uppercase tracking-[0.22em] text-mist md:flex-row md:items-center">
          <span>
            © {new Date().getFullYear()} {site.brand.name}. All rights reserved.
          </span>
          <ul className="flex flex-wrap items-center gap-6">
            {site.footer.legal.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  className="transition-colors duration-300 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>{site.brand.location}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
