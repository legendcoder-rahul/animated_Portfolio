'use client'

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const text =
  "Welcome to my portfolio! I'm a passionate web developer with a knack for creating dynamic and responsive web applications. With expertise in React, Node.js, and MongoDB, I thrive on turning complex problems into elegant solutions. Explore my projects to see how I bring ideas to life through code.";

const STATS = [
  { number: "10+", label: "Projects Completed" },
  { number: "2+", label: "Years Experience" },
  { number: "5+", label: "Happy Clients" },
  { number: "15+", label: "Technologies" },
];

const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Freelance",
    period: "2024 — Present",
    description: "Building end-to-end web applications with modern tech stacks for diverse clients.",
  },
  {
    role: "Creative Developer & Designer",
    company: "Self Initiated",
    period: "2023 — 2024",
    description: "Designing and developing interactive web experiences with focus on motion, WebGL, and user experience.",
  },
];

export default function About() {
  const paraRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const para = paraRef.current;
    if (!para) return;

    const letterEls = para.querySelectorAll(".letter");

    const ctx = gsap.context(() => {
      // 1. Character-by-character scrub text animation
      gsap.to(letterEls, {
        x: 0,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        stagger: 0.008,
        scrollTrigger: {
          trigger: para,
          start: "top 80%",
          end: "bottom 30%",
          scrub: 1.2,
        },
      });

      // 2. Stats counter reveal
      gsap.fromTo(
        ".stat-number",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".stats-container", start: "top 85%", once: true },
        }
      );

      // 3. Experience items reveal
      gsap.fromTo(
        ".exp-item",
        { opacity: 0, y: 40, x: -15 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".exp-container", start: "top 80%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const characters = text.split("");

  return (
    <div id="about" ref={sectionRef} className="bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 py-16 md:py-24">
      
      {/* ── Section Header ── */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-[8vw] mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-[1px] bg-[var(--color-text-muted)]" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)]">
            About Me
          </span>
        </div>
      </div>

      {/* ── Animated Scrub Paragraph ── */}
      <section className="px-4 sm:px-6 md:px-8 lg:px-[8vw] py-10 md:py-16">
        <p
          ref={paraRef}
          className="text-[var(--color-text)] text-[clamp(1.25rem,4.5vw,2.8rem)] leading-[1.3] sm:leading-relaxed font-light max-w-5xl"
          style={{ wordSpacing: "0px" }}
        >
          {characters.map((char, i) => (
            <span
              key={i}
              className="letter"
              style={{
                display: "inline",
                transform: "translateX(30px)",
                opacity: 0,
                transformOrigin: "left center",
              }}
            >
              {char}
            </span>
          ))}
        </p>
      </section>

      {/* ── Stats & Experience Grid (Restored & Polished) ── */}
      <div className="px-4 sm:px-6 md:px-8 lg:px-[8vw] pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Stats Column */}
        <div className="lg:col-span-4 stats-container">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)] mb-6 block">
            Impact in Numbers
          </span>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <div key={i} className="stat-number py-4 border-t border-[var(--color-border)]">
                <p className="text-[clamp(2rem,4vw,2.8rem)] font-black leading-none tracking-tight">
                  {stat.number}
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-text-secondary)] mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Column */}
        <div className="lg:col-span-8">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)] mb-6 block">
            Experience & Journey
          </span>
          <div className="exp-container space-y-0">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={i}
                className="exp-item group border-t border-[var(--color-border)] py-6 hover:pl-3 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                  <div>
                    <h4 className="text-lg font-semibold">{exp.role}</h4>
                    <p className="text-sm text-[var(--color-text-secondary)]">{exp.company}</p>
                  </div>
                  <span className="text-xs tracking-wider text-[var(--color-text-muted)] uppercase font-mono">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs md:text-sm leading-relaxed text-[var(--color-text-secondary)] max-w-xl">
                  {exp.description}
                </p>
              </div>
            ))}
            <div className="border-t border-[var(--color-border)]" />
          </div>
        </div>
      </div>

    </div>
  );
}
