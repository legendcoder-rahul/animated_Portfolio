'use client'

import { useRef, useEffect } from 'react'
import gsap from '@/libs/gsap'

const MarqueeText = ({ 
  text = 'Creative Developer', 
  speed = 30,
  separator = '✦',
  className = '',
  direction = 'left',
}) => {
  const containerRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const singleWidth = track.children[0]?.offsetWidth || 0

    const tween = gsap.to(track, {
      x: direction === 'left' ? -singleWidth : singleWidth,
      ease: 'none',
      duration: speed,
      repeat: -1,
    })

    return () => tween.kill()
  }, [speed, direction])

  const content = (
    <span className="inline-flex items-center gap-8 px-4 shrink-0 whitespace-nowrap">
      <span className="text-[clamp(2rem,6vw,5rem)] font-black tracking-tighter leading-none uppercase" 
        style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
        {text}
      </span>
      <span className="text-[clamp(0.8rem,2vw,1.5rem)] text-[var(--color-text-muted)] mx-4">
        {separator}
      </span>
    </span>
  )

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden py-6 md:py-10 border-y border-[var(--color-border)] ${className}`}
    >
      <div
        ref={trackRef}
        className="flex items-center"
        style={{ width: 'max-content' }}
      >
        {/* Repeat content enough times for seamless loop */}
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="inline-flex items-center gap-8 px-4 shrink-0 whitespace-nowrap">
            <span className="text-[clamp(2rem,6vw,5rem)] font-black tracking-tighter leading-none uppercase stroke-text"
              style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
              {text}
            </span>
            <span className="text-[clamp(0.8rem,2vw,1.5rem)] text-[var(--color-text-muted)] mx-4">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default MarqueeText
