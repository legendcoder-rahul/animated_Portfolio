'use client'

import { useRef, useState, useEffect } from 'react'
import gsap from '@/libs/gsap'

const GREETINGS = [
  'Hello',
  'नमस्ते',
  'Bonjour',
  'Hola',
  'Ciao',
  'こんにちは',
  'Hallå',
  'Olá',
  'مرحبا',
]

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null)
  const wordsRef = useRef(null)
  const counterRef = useRef(null)
  const curveRef = useRef(null)
  const [counter, setCounter] = useState(0)
  const [currentWord, setCurrentWord] = useState(0)

  useEffect(() => {
    // Prevent scroll during preloader
    document.body.style.overflow = 'hidden'

    const tl = gsap.timeline()

    // Word cycling
    const wordInterval = setInterval(() => {
      setCurrentWord(prev => {
        if (prev >= GREETINGS.length - 1) {
          clearInterval(wordInterval)
          return prev
        }
        return prev + 1
      })
    }, 180)

    // Counter animation
    const counterObj = { val: 0 }
    gsap.to(counterObj, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setCounter(Math.floor(counterObj.val)),
    })

    // After words finish cycling, start exit
    const exitTimer = setTimeout(() => {
      const exitTl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = ''
          onComplete?.()
        },
      })

      // Fade out words and counter
      exitTl.to([wordsRef.current, counterRef.current], {
        opacity: 0,
        y: -30,
        duration: 0.4,
        ease: 'power3.in',
      })

      // Animate the container up with curve
      exitTl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        '-=0.1'
      )

      // Animate the curve
      exitTl.to(
        curveRef.current,
        {
          attr: { d: 'M0 0 Q500 0 1000 0 L1000 0 L0 0' },
          duration: 0.9,
          ease: 'power4.inOut',
        },
        '<'
      )
    }, 2400)

    return () => {
      clearInterval(wordInterval)
      clearTimeout(exitTimer)
      document.body.style.overflow = ''
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="preloader"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-accent-text)',
      }}
    >
      {/* Greeting Word */}
      <div
        ref={wordsRef}
        style={{
          position: 'relative',
          height: '6rem',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h2
          key={currentWord}
          className="preloader-word"
          style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: 700,
            fontFamily: "var(--font-jetbrains-mono), 'JetBrains Mono', monospace",
            letterSpacing: '-0.02em',
            animation: 'wordSlideIn 0.2s ease-out forwards',
          }}
        >
          {GREETINGS[currentWord]}
          <span
            style={{
              display: 'inline-block',
              width: '0.6rem',
              height: '0.6rem',
              borderRadius: '50%',
              backgroundColor: 'currentColor',
              marginLeft: '0.4rem',
              verticalAlign: 'middle',
              opacity: 0.6,
            }}
          />
        </h2>
      </div>

      {/* Counter */}
      <div
        ref={counterRef}
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: '3rem',
          fontSize: 'clamp(1rem, 2vw, 1.2rem)',
          fontFamily: "var(--font-jetbrains-mono), 'JetBrains Mono', monospace",
          fontWeight: 300,
          opacity: 0.7,
        }}
      >
        {counter}%
      </div>

      {/* Bottom Curve SVG */}
      <svg
        style={{
          position: 'absolute',
          bottom: '-1px',
          left: 0,
          width: '100%',
          height: '80px',
          transform: 'translateY(100%)',
        }}
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
      >
        <path
          ref={curveRef}
          d="M0 0 Q500 80 1000 0 L1000 80 L0 80"
          fill="var(--color-accent)"
        />
      </svg>
    </div>
  )
}

export default Preloader
