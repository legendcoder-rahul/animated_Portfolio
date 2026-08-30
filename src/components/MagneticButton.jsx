'use client'

import { useRef, useEffect } from 'react'
import gsap from '@/libs/gsap'

const MagneticButton = ({ children, className = '', strength = 0.35, ...props }) => {
  const btnRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const btn = btnRef.current
    if (!btn) return

    // Don't apply on touch devices
    if ('ontouchstart' in window) return

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(btn, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power3.out',
      })

      if (innerRef.current) {
        gsap.to(innerRef.current, {
          x: x * strength * 0.5,
          y: y * strength * 0.5,
          duration: 0.4,
          ease: 'power3.out',
        })
      }
    }

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)',
      })

      if (innerRef.current) {
        gsap.to(innerRef.current, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.3)',
        })
      }
    }

    btn.addEventListener('mousemove', handleMouseMove)
    btn.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      btn.removeEventListener('mousemove', handleMouseMove)
      btn.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [strength])

  return (
    <div ref={btnRef} className={`magnetic-btn ${className}`} style={{ display: 'inline-block' }} {...props}>
      <div ref={innerRef}>
        {children}
      </div>
    </div>
  )
}

export default MagneticButton
