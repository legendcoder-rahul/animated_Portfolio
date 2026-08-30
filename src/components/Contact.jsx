'use client';

import { useRef } from "react";
import gsap, { ScrollTrigger, useGSAP } from "@/libs/gsap";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/legendcoder-rahul', icon: '↗' },
  { label: 'LinkedIn', href: '#', icon: '↗' },
  { label: 'Twitter', href: '#', icon: '↗' },
  { label: 'Email', href: 'mailto:rahul@example.com', icon: '→' },
];

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null);

  useGSAP(() => {
    // Staggered form fields reveal
    gsap.fromTo('.contact-form-field',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%',
          once: true,
        }
      }
    );

    // Submit button reveal
    gsap.fromTo('.contact-submit',
      { opacity: 0, y: 20, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.contact-submit',
          start: 'top 90%',
          once: true,
        }
      }
    );

    // Social links stagger
    gsap.fromTo('.social-link',
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.social-links-container',
          start: 'top 85%',
          once: true,
        }
      }
    );

    // Footer text parallax
    gsap.fromTo('.footer-year',
      { y: 60 },
      {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-footer',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.5,
        }
      }
    );

  }, { scope: sectionRef });

  return (
    <div id="contact" ref={sectionRef} className="bg-[var(--color-bg)] text-[var(--color-text)] transition-colors duration-300 relative">

      {/* ── Section Heading ── */}
      <div className="px-6 md:px-12 pt-20 md:pt-32">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)]">
            Available for projects
          </span>
        </div>

        <TextReveal trigger="scroll" scrollStart="top 80%" splitBy="chars" duration={1.2} ease="power4.out">
          <h1 className="text-[clamp(2.5rem,10vw,8rem)] font-black leading-[0.95] tracking-tight">
            LET&apos;S GET
          </h1>
        </TextReveal>
        <TextReveal trigger="scroll" scrollStart="top 80%" splitBy="chars" duration={1.2} delay={0.15} ease="power4.out">
          <h1 className="text-[clamp(2.5rem,10vw,8rem)] font-black leading-[0.95] tracking-tight stroke-text">
            IN TOUCH
          </h1>
        </TextReveal>
      </div>

      {/* ── Main Content ── */}
      <div className="px-6 md:px-12 mt-12 md:mt-20 flex flex-col lg:flex-row gap-12 lg:gap-20">

        {/* Left Column - Info + Socials */}
        <div className="lg:w-[40%]">
          <TextReveal trigger="scroll" scrollStart="top 85%" splitBy="lines" duration={1}>
            <p className="text-lg md:text-xl leading-relaxed text-[var(--color-text-secondary)] mb-10">
              Have a project in mind? Let&apos;s create something extraordinary together.
              I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
          </TextReveal>

          <div className="social-links-container">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)] mb-4 block">
              Connect
            </span>
            <div className="flex flex-col gap-1 mt-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link group flex items-center justify-between py-3 border-b border-[var(--color-border)] hover:pl-3 transition-all duration-300"
                  style={{ opacity: 0 }}
                >
                  <span className="text-sm tracking-wide text-[var(--color-text-secondary)] group-hover:text-[var(--color-text)] transition-colors duration-300">
                    {social.label}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="lg:w-[60%]" ref={formRef}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label className="block mb-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)]">
                  Full Name
                </label>
                <input
                  className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-text)] transition-colors duration-500"
                  placeholder="John Doe"
                  type="text"
                />
              </div>
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label className="block mb-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)]">
                  Email
                </label>
                <input
                  className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-text)] transition-colors duration-500"
                  placeholder="john@email.com"
                  type="email"
                />
              </div>
            </div>

            <div className="contact-form-field" style={{ opacity: 0 }}>
              <label className="block mb-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)]">
                Subject
              </label>
              <input
                className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-text)] transition-colors duration-500"
                placeholder="Project collaboration"
                type="text"
              />
            </div>

            <div className="contact-form-field" style={{ opacity: 0 }}>
              <label className="block mb-2 text-[10px] tracking-[0.3em] uppercase text-[var(--color-text-secondary)]">
                Message
              </label>
              <textarea
                className="w-full bg-transparent border-b border-[var(--color-border)] py-4 text-base text-[var(--color-text)] outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-text)] transition-colors duration-500 resize-none"
                placeholder="Tell me about your project..."
                rows="4"
              />
            </div>

            <div className="contact-submit pt-4" style={{ opacity: 0 }}>
              <MagneticButton strength={0.25}>
                <button className="group relative px-10 py-4 bg-[var(--color-accent)] text-[var(--color-accent-text)] rounded-full text-xs tracking-[0.2em] uppercase overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-[var(--color-text)] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                </button>
              </MagneticButton>
            </div>
          </form>
        </div>
      </div>

      {/* ── Footer ── */}
      <div className="contact-footer px-6 md:px-12 mt-24 md:mt-32 pb-8">
        <div className="border-t border-[var(--color-border)] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <p className="footer-year text-[clamp(3rem,8vw,6rem)] font-black leading-none tracking-tight text-[var(--color-text-dim)]">
                ©2025
              </p>
            </div>
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-xs tracking-wide text-[var(--color-text-secondary)]">
              <div>
                <p className="mb-1 text-[var(--color-text-muted)]">Designed & Built by</p>
                <p className="text-[var(--color-text)]">Rahul</p>
              </div>
              <div>
                <p className="mb-1 text-[var(--color-text-muted)]">Location</p>
                <p className="text-[var(--color-text)]">India</p>
              </div>
              <div>
                <p className="mb-1 text-[var(--color-text-muted)]">Local Time</p>
                <p className="text-[var(--color-text)]">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })} IST</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;