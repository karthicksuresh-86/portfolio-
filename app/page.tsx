"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/layout/Preloader";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Introduction from "@/components/sections/Introduction";
import Services from "@/components/sections/Services";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Skills from "@/components/sections/Skills";
import Timeline from "@/components/sections/Timeline";
import About from "@/components/sections/About";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

// Dynamic imports for performance
const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});
const SmoothScrollProvider = dynamic(
  () => import("@/components/ui/SmoothScrollProvider"),
  { ssr: false }
);
const ScrollProgress = dynamic(
  () => import("@/components/ui/ScrollProgress"),
  { ssr: false }
);

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {preloaderDone && (
        <SmoothScrollProvider>
          <CustomCursor />
          <ScrollProgress />
          <Navigation />

          <main id="main-content">
            <Hero />
            <Introduction />

            {/* Divider */}
            <div className="container-wide">
              <div className="hr" />
            </div>

            <Services />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <FeaturedWork />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <Skills />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <Timeline />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <About />

            <Stats />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <Testimonials />

            <div className="container-wide">
              <div className="hr" />
            </div>

            <Contact />
          </main>

          <Footer />
        </SmoothScrollProvider>
      )}
    </>
  );
}
