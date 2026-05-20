"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";
import { site, Project } from "@/content/site";
import { RevealText, RevealBlur } from "@/components/ui/RevealText";

/**
 * Portfolio — sticky horizontal scroll showcase.
 * The outer section is tall (height = N * 100vh), and the inner track
 * is `position: sticky` and translates horizontally based on scroll
 * progress. This is the signature "cinematic" animation pattern.
 */
export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // The track contains: intro panel + N project panels.
  // We want the track to slide from 0 to -((N) * 100vw) approximately.
  // Use 100% per panel, accounting for intro panel.
  const projectCount = site.projects.length;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${(projectCount / (projectCount + 1)) * 100}%`]
  );

  return (
    <section
      id="portfolio"
      ref={ref}
      style={{ height: `${(projectCount + 1) * 100}vh` }}
      className="relative bg-ink-0"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex h-full"
        >
          {/* Intro panel */}
          <div className="relative flex h-full w-screen shrink-0 items-end px-6 pb-24 pt-32 md:px-14">
            <div className="container-edge w-full">
              <RevealBlur>
                <p className="eyebrow">Selected Work — 03</p>
              </RevealBlur>
              <RevealText
                as="h2"
                text="Recent stories, shipped end to end."
                className="display mt-8 max-w-5xl text-display-md text-white md:text-display-lg"
                stagger={0.04}
              />
              <RevealBlur delay={0.2}>
                <div className="mt-10 flex flex-col gap-4 text-mist md:flex-row md:items-center md:gap-8">
                  <span className="text-sm">
                    Scroll to navigate projects →
                  </span>
                  <span className="hidden h-px w-24 bg-white/20 md:block" />
                  <span className="text-xs uppercase tracking-[0.22em]">
                    {projectCount} Featured Projects
                  </span>
                </div>
              </RevealBlur>
            </div>
          </div>

          {/* Project panels */}
          {site.projects.map((p, i) => (
            <ProjectPanel
              key={p.slug}
              project={p}
              index={i}
              total={projectCount}
              progress={scrollYProgress}
            />
          ))}
        </motion.div>

        {/* Progress bar */}
        <div className="absolute bottom-8 left-0 right-0 z-10 px-6 md:px-14">
          <div className="container-edge flex items-center gap-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-mist">
              Work
            </span>
            <div className="relative h-px flex-1 bg-white/10">
              <motion.div
                style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
                className="absolute inset-0 bg-white"
              />
            </div>
            <span className="font-mono text-[11px] text-mist">
              01 — 0{projectCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Panel-local progress: when the user is "centered" on this panel,
  // local progress is ~0.5. Used for subtle inner parallax.
  const segment = 1 / (total + 1);
  const start = (index + 1) * segment;
  const end = (index + 2) * segment;

  const imgScale = useTransform(progress, [start - 0.05, end + 0.05], [1.15, 1]);
  const imgX = useTransform(progress, [start - 0.05, end + 0.05], ["6%", "-6%"]);
  const titleX = useTransform(progress, [start, end], ["8%", "-8%"]);

  return (
    <article className="relative flex h-full w-screen shrink-0 items-center px-6 md:px-14">
      <div className="relative h-[78vh] w-full overflow-hidden rounded-2xl border border-white/10">
        <motion.img
          src={project.cover}
          alt={project.title}
          style={{ scale: imgScale, x: imgX }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

        {/* Top meta */}
        <div className="absolute left-8 right-8 top-8 flex items-center justify-between text-mist md:left-12 md:right-12">
          <span className="font-mono text-xs uppercase tracking-[0.22em]">
            0{index + 1} / 0{total}
          </span>
          <span className="text-xs uppercase tracking-[0.22em]">
            {project.year}
          </span>
        </div>

        {/* Bottom title */}
        <motion.div
          style={{ x: titleX }}
          className="absolute bottom-10 left-8 right-8 flex flex-col gap-4 md:bottom-14 md:left-12 md:right-12 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-mist">
              {project.category}
            </p>
            <h3 className="display mt-3 max-w-3xl text-display-sm text-white md:text-display-md">
              {project.title}
            </h3>
          </div>
          <a
            href="#cta"
            data-cursor="view"
            data-cursor-label="Open"
            className="inline-flex items-center gap-3 self-start rounded-full border border-white/30 bg-white/5 px-5 py-3 text-xs uppercase tracking-[0.22em] text-white backdrop-blur transition-colors duration-500 hover:bg-white hover:text-ink-0"
          >
            View case
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M3 11L11 3M11 3H5M11 3V9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </article>
  );
}
