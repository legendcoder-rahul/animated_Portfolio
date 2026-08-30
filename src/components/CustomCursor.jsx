'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import gsap from '@/libs/gsap'

const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const textRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const [isHovering, setIsHovering] = useState(false)

  const onMouseMove = useCallback((e) => {
    pos.current = { x: e.clientX, y: e.clientY }
    if (!isVisible) setIsVisible(true)
  }, [isVisible])

  useEffect(() => {
    // Don't show custom cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return

    // Hide default cursor
    document.documentElement.style.cursor = 'none'

    window.addEventListener('mousemove', onMouseMove)

    // GSAP ticker for smooth following
    const update = () => {
      if (dotRef.current) {
        gsap.set(dotRef.current, {
          x: pos.current.x,
          y: pos.current.y,
        })
      }
      if (ringRef.current) {
        gsap.to(ringRef.current, {
          x: pos.current.x,
          y: pos.current.y,
          duration: 0.15,
          ease: 'power2.out',
        })
      }
    }

    gsap.ticker.add(update)

    // Hover detection for interactive elements
    const handleMouseOver = (e) => {
      const target = e.target.closest(
        'a, button, [data-cursor], input, textarea, [role="button"]'
      )
      if (target) {
        setIsHovering(true)
        const cursorAttr = target.getAttribute('data-cursor')
        if (cursorAttr) {
          setCursorText(cursorAttr)
        }

        gsap.to(ringRef.current, {
          scale: 2.5,
          opacity: 0.15,
          duration: 0.35,
          ease: 'power3.out',
        })
        gsap.to(dotRef.current, {
          scale: 0.5,
          duration: 0.35,
          ease: 'power3.out',
        })
      }
    }

    const handleMouseOut = (e) => {
      const target = e.target.closest(
        'a, button, [data-cursor], input, textarea, [role="button"]'
      )
      if (target) {
        setIsHovering(false)
        setCursorText('')

        gsap.to(ringRef.current, {
          scale: 1,
          opacity: 0.5,
          duration: 0.35,
          ease: 'power3.out',
        })
        gsap.to(dotRef.current, {
          scale: 1,
          duration: 0.35,
          ease: 'power3.out',
        })
      }
    }

    // Image hover - show "View"
    const handleImageOver = (e) => {
      const target = e.target.closest('[data-cursor-view]')
      if (target) {
        setCursorText('View')
        setIsHovering(true)
        gsap.to(ringRef.current, {
          scale: 4,
          opacity: 0.9,
          backgroundColor: 'var(--color-accent)',
          duration: 0.4,
          ease: 'power3.out',
        })
        gsap.to(dotRef.current, {
          scale: 0,
          duration: 0.3,
        })
      }
    }

    const handleImageOut = (e) => {
      const target = e.target.closest('[data-cursor-view]')
      if (target) {
        setCursorText('')
        setIsHovering(false)
        gsap.to(ringRef.current, {
          scale: 1,
          opacity: 0.5,
          backgroundColor: 'transparent',
          duration: 0.4,
          ease: 'power3.out',
        })
        gsap.to(dotRef.current, {
          scale: 1,
          duration: 0.3,
        })
      }
    }

    // Mouse down/up for click feedback
    const handleMouseDown = () => {
      gsap.to(ringRef.current, { scale: isHovering ? 2 : 0.8, duration: 0.15 })
      gsap.to(dotRef.current, { scale: 0.6, duration: 0.15 })
    }

    const handleMouseUp = () => {
      gsap.to(ringRef.current, { scale: isHovering ? 2.5 : 1, duration: 0.25 })
      gsap.to(dotRef.current, { scale: isHovering ? 0.5 : 1, duration: 0.25 })
    }

    // Hide when mouse leaves window
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)
    document.addEventListener('mouseover', handleImageOver)
    document.addEventListener('mouseout', handleImageOut)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      document.documentElement.style.cursor = ''
      window.removeEventListener('mousemove', onMouseMove)
      gsap.ticker.remove(update)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      document.removeEventListener('mouseover', handleImageOver)
      document.removeEventListener('mouseout', handleImageOut)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [onMouseMove, isHovering])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
    return null
  }

  return (
    <div
      className="custom-cursor-container"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 99999,
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.3s',
        mixBlendMode: 'difference',
      }}
    >
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          transform: 'translate(-50%, -50%)',
          zIndex: 2,
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.5)',
          backgroundColor: 'transparent',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        {cursorText && (
          <span
            ref={textRef}
            style={{
              fontSize: '10px',
              fontWeight: 600,
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap',
              fontFamily: "var(--font-jetbrains-mono), 'JetBrains Mono', monospace",
            }}
          >
            {cursorText}
          </span>
        )}
      </div>
    </div>
  )
}

export default CustomCursor
