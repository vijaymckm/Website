"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef, createElement } from "react";
import clsx from "clsx";

type TextTag = "h1" | "h2" | "h3" | "h4" | "h5" | "p" | "span" | "div";

/**
 * Word-by-word text reveal. Splits on whitespace and animates each
 * token from below with staggered timing — the headline animation
 * pattern used through the site.
 */
export function RevealText({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  duration = 0.95,
  once = true,
}: {
  text: string;
  as?: TextTag;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once, margin: "-15% 0px -15% 0px" });

  const words = text.split(" ");

  const children = words.map((word, i) => (
    <span key={`${word}-${i}`} className="reveal-line mr-[0.25em] last:mr-0">
      <motion.span
        initial={{ y: "120%", opacity: 0 }}
        animate={
          inView ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }
        }
        transition={{
          duration,
          delay: delay + i * stagger,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {word}
      </motion.span>
    </span>
  ));

  return createElement(
    as,
    {
      ref,
      className: clsx("flex flex-wrap", className),
      "aria-label": text,
    },
    children
  );
}

/**
 * Soft blur-in reveal for body copy and supporting content.
 */
export function RevealBlur({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-15% 0px -10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: "blur(14px)", y }}
      animate={
        inView
          ? { opacity: 1, filter: "blur(0px)", y: 0 }
          : { opacity: 0, filter: "blur(14px)", y }
      }
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
