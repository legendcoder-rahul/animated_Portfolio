'use client';

import { useState, useEffect, useRef } from "react";
import gsap, { ScrollTrigger, useGSAP } from "@/libs/gsap";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";

const ROLES = ["Creative Developer", "UI/UX Designer", "Digital Craftsman", "Motion Artist"];

function useScramble(text, trigger) {
  const [display, setDisplay] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#@$%&ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  useEffect(() => {
    if (!trigger) return;
    let frame = 0;
    let interval;
    const totalFrames = 18;

    interval = setInterval(() => {
      frame++;
      setDisplay(
        text.split("").map((char, i) => {
          if (char === " ") return " ";
          if (frame / totalFrames > i / text.length) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );

      if (frame >= totalFrames + text.length) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, [trigger, text]);

  return display;
}

const handleScroll = (targetId) => {
  const elem = document.getElementById(targetId);
  if (elem) {
    elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const SKILLS = ["Html", "Css", "JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "GenAI", "Three.js", "GSAP", "Figma", "Next.js", "WebGL", "Framer", "Scss", "Tailwind CSS"];

export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [scrambleTrigger, setScrambleTrigger] = useState(false);
  const heroRef = useRef(null);
  const skillsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => setScrambleTrigger(true), 400);
    }, 200);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      setRoleIdx(i => (i + 1) % ROLES.length);
    }, 2500);

    return () => clearInterval(cycle);
  }, []);

  // Staggered entry animation for all hero elements
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 2.8 }); // Wait for preloader

    tl.fromTo('.hero-role',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
    .fromTo('.hero-subtitle',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-desc',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-buttons > *',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo('.hero-skills-container',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.scroll-indicator',
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      '-=0.2'
    );

    // Parallax on hero text — moves slower than scroll
    gsap.to('.hero-name', {
      y: 120,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      }
    });

    gsap.to('.hero-subtitle', {
      y: 60,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      }
    });

    // Fade out hero on scroll
    gsap.to(heroRef.current, {
      opacity: 0.3,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: '60% top',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Scroll indicator bounce
    gsap.to('.scroll-indicator-arrow', {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      ease: 'power1.inOut',
    });

    // Skills stagger entry
    gsap.fromTo('.skill-pill',
      { opacity: 0, scale: 0.8, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: { each: 0.04, from: 'random' },
        ease: 'back.out(1.7)',
        delay: 3.5,
      }
    );

  }, { scope: heroRef });

  const nameDisplay = useScramble("RAHUL", scrambleTrigger);

  return (
    <div id="hero" ref={heroRef} className="bg-[var(--color-bg)] text-[var(--color-text)] font-mono overflow-hidden transition-colors duration-300 relative min-h-screen">

      {/* HERO */}
      <section className="px-6 md:px-12 pt-32 pb-16">

        {/* Role */}
        <div className="hero-role flex items-center gap-2 mb-6" style={{ opacity: 0 }}>
          <div className="w-2 h-2 bg-[var(--color-text)] rounded-full animate-pulse" />
          <span className="text-xs tracking-widest text-[var(--color-text-secondary)] uppercase">
            {ROLES[roleIdx]}
          </span>
        </div>

        <h1 className={`hero-name font-black leading-none text-[clamp(60px,15vw,180px)] transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
          {nameDisplay}
        </h1> 
       
        <h2 className="hero-subtitle font-black leading-none text-4xl stroke-text mb-8" style={{ opacity: 0 }}>
          software developer &amp; designer
        </h2>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mt-6">
          <p className="hero-desc text-sm text-[var(--color-text-secondary)] max-w-sm leading-relaxed" style={{ opacity: 0 }}>
            Every detail we craft carries clarity, intention,
            and quiet confidence. That&apos;s how we design
            and build websites that work — and feel
            right. </p>

          <div className="hero-buttons flex gap-4">
            <MagneticButton>
              <button onClick={() => handleScroll('projects')} className="px-6 py-3 bg-[var(--color-accent)] text-[var(--color-accent-text)] rounded-full text-xs tracking-widest uppercase hover:opacity-85 transition cursor-none">
                View Work ↗
              </button>
            </MagneticButton>

            <MagneticButton>
              <a href="/resume.pdf" download className="px-6 py-3 border border-[var(--color-border)] rounded-full text-xs tracking-widest uppercase hover:bg-[var(--color-hover-bg)] transition inline-block">
                Resume ↓
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Skills Pills */}
        <div className="hero-skills-container mt-16 md:mt-20" style={{ opacity: 0 }}>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)] mb-4 block">
            Technologies & Tools
          </span>
          <div ref={skillsRef} className="flex flex-wrap gap-2 mt-3">
            {SKILLS.map((skill, i) => (
              <span
                key={skill}
                className="skill-pill px-4 py-1.5 text-xs tracking-wide border border-[var(--color-border)] rounded-full text-[var(--color-text-secondary)] hover:text-[var(--color-text)] hover:border-[var(--color-text)] transition-all duration-300 cursor-default"
                style={{ opacity: 0 }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </section>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ opacity: 0 }}>
        <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)]">
          Scroll
        </span>
        <div className="scroll-indicator-arrow w-[1px] h-8 bg-[var(--color-text-secondary)] relative">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 border-r border-b border-[var(--color-text-secondary)] rotate-45 -mb-0.5" />
        </div>
      </div>

    </div>
  );
}