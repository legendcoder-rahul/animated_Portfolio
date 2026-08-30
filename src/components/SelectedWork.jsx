'use client'

import React, { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeader from './SectionHeader'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'JobHunt',
    image: '/projects/minimal_1.jpg',
    overview: 'A web application for job seekers to find and apply for jobs, build professional profiles, and generate AI-powered resumes.',
    technologies: 'React, Node.js, Express, MongoDB, GenAI',
    industry: 'HR Tech · SaaS',
    client: 'Personal Project',
    github: 'https://github.com/legendcoder-rahul/JobHunt',
    demo: 'https://job-hunt-seven-weld.vercel.app/',
  },
  {
    id: 2,
    title: 'IndoAI',
    image: '/projects/minimal_2.jpg',
    overview: 'An AI platform focused on localized intelligent search and multilingual generative assistance.',
    technologies: 'React, Express, MongoDB, GSAP, Tailwind CSS, GenAI',
    industry: 'Creative · AI Search',
    client: 'Self Initiated',
    github: 'https://github.com/legendcoder-rahul/Perplexity',
    demo: 'https://perplexity-seven-smoky.vercel.app',
  },
  {
    id: 3,
    title: 'Modify',
    image: '/projects/minimal_3.jpg',
    overview: 'A mood detection and music recommendation app that analyzes user input to suggest personalized playlists.',
    technologies: 'Next.js, OpenAI API, Prisma, PostgreSQL',
    industry: 'Artificial Intelligence',
    client: 'Freelance',
    github: 'https://github.com/legendcoder-rahul/Modify',
    demo: 'https://modify-texn.onrender.com/',
  },
  {
    id: 4,
    title: 'Snitch',
    image: '/projects/minimal_4.jpg',
    overview: 'An E-commerce platform for tech gadgets, offering a curated selection of products and modern checkout flow.',
    technologies: 'React, Tailwind CSS, Node.js, Express',
    industry: 'E-Commerce',
    client: 'Open Source',
    github: 'https://github.com/legendcoder-rahul/Snitch',
    demo: 'https://snitch-six.vercel.app',
  },
  {
    id: 5,
    title: 'DesignTool',
    image: '/projects/minimal_5.jpg',
    overview: 'A lightweight browser-based Figma-inspired vector design canvas supporting live multiplayer collaboration.',
    technologies: 'React, HTML5 Canvas, Tailwind CSS, WebSockets',
    industry: 'Creative DevTool',
    client: 'Open Source',
    github: 'https://github.com/legendcoder-rahul/Design-Tool',
    demo: 'https://design-tool-black.vercel.app',
  },
]

/* ─── Reusable Row ─────────────────────────────────── */
const Row = ({ label, value, mobile }) => (
  <div className={`border-t border-[var(--color-border)] ${mobile ? 'py-2.5' : 'py-3'}`}>
    <div className="flex items-start gap-4">
      <span className={`text-[var(--color-text-secondary)] shrink-0 ${mobile ? 'text-xs w-24' : 'text-xs uppercase tracking-wider w-28'}`}>{label}</span>
      <span className={`text-[var(--color-text)] flex-1 leading-snug ${mobile ? 'text-xs' : 'text-sm'}`}>{value}</span>
    </div>
  </div>
)

/* ─── Mobile Accordion Item ────────────────────────── */
const MobileItem = ({ project }) => {
  const [open, setOpen] = useState(false)
  const bodyRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    if (!bodyRef.current || !innerRef.current) return
    if (open) {
      gsap.to(bodyRef.current, { height: innerRef.current.offsetHeight, duration: 0.4, ease: 'power3.out' })
      gsap.to(innerRef.current, { opacity: 1, y: 0, duration: 0.35, delay: 0.05, ease: 'power2.out' })
    } else {
      gsap.to(bodyRef.current, { height: 0, duration: 0.3, ease: 'power3.in' })
      gsap.to(innerRef.current, { opacity: 0, y: 8, duration: 0.2 })
    }
  }, [open])

  return (
    <div className="border-t border-[var(--color-border)] px-4">
      <button
        onClick={() => setOpen(p => !p)}
        className="w-full flex items-center justify-between py-4 px-2 text-left"
      >
        <span
          className="font-black leading-none tracking-tight transition-colors duration-300"
          style={{
            fontSize: 'clamp(1.8rem, 8vw, 2.5rem)',
            color: open ? 'var(--color-text)' : 'var(--color-text-dim)',
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
          }}
        >
          {project.title}
        </span>
        <span
          className="text-2xl font-light ml-4 shrink-0 transition-all duration-300"
          style={{
            color: open ? 'var(--color-text)' : 'var(--color-text-dim)',
            display: 'inline-block',
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
        >
          +
        </span>
      </button>

      <div ref={bodyRef} style={{ height: 0, overflow: 'hidden' }}>
        <div ref={innerRef} style={{ opacity: 0, transform: 'translateY(8px)' }} className="px-2 pb-6">
          <div className="w-full h-48 overflow-hidden rounded-md mb-4 border border-[var(--color-border)]">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
          <Row label="Overview" value={project.overview} mobile />
          <Row label="Tech" value={project.technologies} mobile />
          <Row label="Category" value={project.industry} mobile />
          <div className="flex gap-6 mt-4 pt-3 border-t border-[var(--color-border)]">
            <a href={project.github} target="_blank" rel="noreferrer" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-xs tracking-widest uppercase transition-colors">Github ↗</a>
            <a href={project.demo} target="_blank" rel="noreferrer" className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-xs tracking-widest uppercase transition-colors">Live Demo ↗</a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Main ─────────────────────────────────────────── */
const Projects = () => {
  const containerRef = useRef(null)
  const titleRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (window.innerWidth < 1024) return

    const ctx = gsap.context(() => {
      projects.forEach((_, i) => {
        ScrollTrigger.create({
          trigger: titleRefs.current[i],
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => setActiveIndex(i),
          onEnterBack: () => setActiveIndex(i),
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div id="projects" ref={containerRef} className="bg-[var(--color-bg)] py-12 md:py-20 text-[var(--color-text)] w-full">

      {/* ══ SECTION HEADER ══ */}
      <SectionHeader
        label="Featured Projects"
        title="Selected Work"
        subtitle="A curated selection of recent production apps & personal engineering experiments."
        number={`0${projects.length}`}
      />

      {/* ══ DESKTOP ══ */}
      <div className="hidden lg:flex w-full gap-8 px-6 lg:px-12">

        {/* Left sticky panel */}
        <div className="desk-left sticky top-24 h-[calc(100vh-6rem)] w-[50%] py-4 flex flex-col justify-start overflow-hidden">
          <div className="relative w-full">
            <div
              key={projects[activeIndex].id}
              className="flex flex-col transition-opacity duration-300"
            >
              <div className="w-full rounded-xl overflow-hidden h-[300px] border border-[var(--color-border)] shadow-md relative group">
                <img
                  src={projects[activeIndex].image}
                  alt={projects[activeIndex].title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>

              <div className="mt-4 bg-[var(--color-bg-elevated)] p-4 rounded-xl border border-[var(--color-border)]">
                <Row label="Overview" value={projects[activeIndex].overview} />
                <Row label="Technologies" value={projects[activeIndex].technologies} />
                <Row label="Industry" value={projects[activeIndex].industry} />
                <div className="flex gap-6 pt-3 mt-1 border-t border-[var(--color-border)]">
                  <a href={projects[activeIndex].github} target="_blank" rel="noreferrer" className="text-xs font-semibold tracking-wider uppercase hover:underline">Github ↗</a>
                  <a href={projects[activeIndex].demo} target="_blank" rel="noreferrer" className="text-xs font-semibold tracking-wider uppercase hover:underline">Live Demo ↗</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right scrolling titles */}
        <div className="desk-right w-[50%] flex flex-col pt-12 pb-32 pl-4">
          <span className="text-[var(--color-text-secondary)] text-[10px] tracking-[0.4em] uppercase mb-8">2024 — 2025</span>
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={(el) => (titleRefs.current[i] = el)}
              onClick={() => setActiveIndex(i)}
              className={`py-6 border-b border-[var(--color-border)] group cursor-pointer transition-all duration-300 ${i === activeIndex ? 'text-[var(--color-text)] pl-4' : 'text-[var(--color-text-dim)] hover:text-[var(--color-text-secondary)] hover:pl-2'}`}
            >
              <div className="flex items-baseline justify-between">
                <h2
                  className="font-black leading-none tracking-tight text-[clamp(2.5rem,4.2vw,4.5rem)] transition-all duration-300"
                  style={{
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  }}
                >
                  {project.title}
                </h2>
                <span className="text-xs font-mono opacity-60">
                  0{i + 1}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ MOBILE ══ */}
      <div className="flex lg:hidden flex-col w-full pt-4">
        {projects.map((project) => (
          <MobileItem key={project.id} project={project} />
        ))}
        <div className="border-t border-[var(--color-border)]" />
      </div>

    </div>
  )
}

export default Projects