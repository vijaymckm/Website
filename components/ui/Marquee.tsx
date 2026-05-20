"use client";

import { ReactNode } from "react";
import clsx from "clsx";

/**
 * Infinite horizontal marquee. Children should be a single track of items;
 * the component duplicates the children so the loop is seamless.
 */
export default function Marquee({
  children,
  speed = 40,
  reverse = false,
  className,
  pauseOnHover = false,
}: {
  children: ReactNode;
  speed?: number; // seconds per loop
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={clsx("relative w-full overflow-hidden", className)}>
      <div
        className={clsx(
          "marquee-track",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex shrink-0 items-center gap-16">{children}</div>
        <div className="flex shrink-0 items-center gap-16" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
