'use client'

import { useState } from 'react'
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import SelectedWork from "@/components/SelectedWork";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import About from "@/components/About";
import MarqueeText from "@/components/MarqueeText";
import ScrollProgress from "@/components/ScrollProgress";
import { projects } from "@/data/projects";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <div>
      {/* Preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* ── Main Content ── */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Marquee Divider */}
      <MarqueeText text="Creative Developer" separator="✦" speed={25} />

      {/* About Section */}
      <About />

      {/* Marquee Divider */}
      <MarqueeText text="Selected Work" separator="→" speed={20} direction="right" />

      {/* Selected Work - Featured Projects */}
      <SelectedWork />

      {/* All Projects Carousel */}
      <InfiniteCarousel projects={projects} />

      {/* Marquee Divider */}
      <MarqueeText text="Let's Connect" separator="✦" speed={22} />

      {/* Contact Section */}
      <Contact />
    </div>
  );
}
