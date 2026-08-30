'use client'

import { useRef } from 'react'
import gsap, { useGSAP } from '@/libs/gsap'
import TextReveal from './TextReveal'

const SectionHeader = ({ 
  label = '',
  title = '', 
  subtitle = '',
  number = '',
  align = 'left',
}) => {
  const headerRef = useRef(null)

  useGSAP(() => {
    gsap.fromTo('.section-header-label',
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true }
      }
    )

    if (number) {
      gsap.fromTo('.section-header-number',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', delay: 0.2,
          scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true }
        }
      )
    }
  }, { scope: headerRef })

  return (
    <div
      ref={headerRef}
      className={`px-6 md:px-12 mb-10 md:mb-16 ${align === 'center' ? 'text-center' : ''}`}
    >
      {/* Label line */}
      <div className={`section-header-label flex items-center gap-3 mb-6 ${align === 'center' ? 'justify-center' : ''}`} style={{ opacity: 0 }}>
        <div className="w-8 h-[1px] bg-[var(--color-text-muted)]" />
        <span className="text-[10px] tracking-[0.4em] uppercase text-[var(--color-text-secondary)]">
          {label}
        </span>
        {number && (
          <span className="section-header-number text-[10px] tracking-[0.3em] text-[var(--color-text-muted)] ml-2" style={{ opacity: 0 }}>
            ({number})
          </span>
        )}
      </div>

      {/* Title */}
      {title && (
        <TextReveal trigger="scroll" scrollStart="top 85%" splitBy="chars" duration={1} ease="power4.out">
          <h2 className={`text-[clamp(2rem,6vw,4.5rem)] font-black leading-[0.95] tracking-tight ${align === 'center' ? 'mx-auto' : ''}`}
            style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
            {title}
          </h2>
        </TextReveal>
      )}

      {/* Subtitle */}
      {subtitle && (
        <TextReveal trigger="scroll" scrollStart="top 85%" splitBy="words" duration={0.8} delay={0.2}>
          <p className={`text-sm md:text-base text-[var(--color-text-secondary)] mt-4 ${align === 'center' ? 'mx-auto max-w-xl' : 'max-w-lg'}`}>
            {subtitle}
          </p>
        </TextReveal>
      )}
    </div>
  )
}

export default SectionHeader
