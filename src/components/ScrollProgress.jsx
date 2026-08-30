'use client'

import { useRef, useEffect } from 'react'
import gsap from '@/libs/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ScrollProgress = () => {
  const barRef = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.to(barRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => {
      if (t.vars?.trigger === document.body) t.kill()
    })
  }, [])

  return (
    <div
      className="fixed top-0 left-0 w-full h-[2px] z-[9999]"
      style={{ pointerEvents: 'none' }}
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{
          transform: 'scaleX(0)',
          background: 'var(--color-text)',
          opacity: 0.7,
        }}
      />
    </div>
  )
}

export default ScrollProgress
