"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";

/**
 * Lenis smooth scrolling provider.
 * Tuned for a "buttery" cinematic feel — slow lerp, generous duration,
 * and a soft easing curve that matches our motion language.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("lenis");
    return () => document.documentElement.classList.remove("lenis");
  }, []);

  return (
    <ReactLenis
      root
      options={{
        duration: 1.35,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        // soft cinematic ease-out
        easing: (t: number) => 1 - Math.pow(1 - t, 3.2),
      }}
    >
      {children}
    </ReactLenis>
  );
}
