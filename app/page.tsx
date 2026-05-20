"use client";

import { useState } from "react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Cursor from "@/components/providers/Cursor";
import Loader from "@/components/Loader";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Studio from "@/components/sections/Studio";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";

/**
 * JAS Studios — Home
 * Section order:
 *   1. Loader
 *   2. Hero
 *   3. About
 *   4. Services
 *   5. Portfolio (horizontal scroll)
 *   6. Process (sticky)
 *   7. Studio Experience (parallax collage)
 *   8. Testimonials (carousel)
 *   9. CTA
 *  10. Footer
 *
 * Lenis smooth scrolling wraps the whole document; the custom cursor
 * floats above. Page content is hidden visually until the loader lifts.
 */
export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <SmoothScroll>
        <main
          aria-hidden={!loaded}
          className="relative"
          style={{
            visibility: loaded ? "visible" : "hidden",
          }}
        >
          <Navigation />
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Process />
          <Studio />
          <Testimonials />
          <CTA />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
