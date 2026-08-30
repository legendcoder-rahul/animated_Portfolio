'use client'

import { useRef, useState, useEffect } from 'react'
import logo from '../../assets/logo.png'
import { RiMenu3Fill } from "react-icons/ri";
import { gsap } from "gsap";
import { IoCloseSharp } from 'react-icons/io5';
import { useTheme } from './ThemeContext';
import MagneticButton from './MagneticButton';

const handleScroll = (targetId) => {
  const elem = document.getElementById(targetId);
  if (elem) {
    elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

/* ─── Sun Icon (Solid circle with 8 block rays matching provided image) ─── */
const SunIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <circle cx="12" cy="12" r="5.2" />
    <rect x="10.75" y="1" width="2.5" height="4.5" rx="0.5" />
    <rect x="10.75" y="18.5" width="2.5" height="4.5" rx="0.5" />
    <rect x="1" y="10.75" width="4.5" height="2.5" rx="0.5" />
    <rect x="18.5" y="10.75" width="4.5" height="2.5" rx="0.5" />
    <rect x="4.4" y="4.4" width="4.5" height="2.5" rx="0.5" transform="rotate(45 6.65 5.65)" />
    <rect x="15.1" y="15.1" width="4.5" height="2.5" rx="0.5" transform="rotate(45 17.35 16.35)" />
    <rect x="15.1" y="6.4" width="4.5" height="2.5" rx="0.5" transform="rotate(-45 17.35 7.65)" />
    <rect x="4.4" y="17.1" width="4.5" height="2.5" rx="0.5" transform="rotate(-45 6.65 18.35)" />
  </svg>
);

/* ─── Moon Icon (Solid crescent matching provided image) ─── */
const MoonIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12.3 2a10 10 0 0 0-.19 14 9.94 9.94 0 0 0 8.89 2 10 10 0 1 1-8.7-16z" />
  </svg>
);

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme()
  const menuRef = useRef(null)
  const menuItemsRef = useRef([])
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = () => {
    if (!isOpen) {
      gsap.to(menuRef.current, {
        clipPath: 'inset(0 0 0% 0)',
        duration: 0.8,
        ease: "power4.inOut"
      })
      gsap.fromTo(menuItemsRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3, ease: "power3.out" }
      )
    } else {
      gsap.to(menuItemsRef.current, {
        y: -40, opacity: 0, duration: 0.3, stagger: 0.05, ease: "power2.in"
      })
      gsap.to(menuRef.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 0.6,
        delay: 0.2,
        ease: "power4.inOut"
      })
    }
    setIsOpen(!isOpen)
  }

  const navLinks = [
    { label: 'Projects', target: 'projects' },
    { label: 'About', target: 'about' },
    { label: 'Contact', target: 'contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
      scrolled 
        ? 'py-2' 
        : 'py-4'
    }`}>

      <div className={`relative flex justify-between items-center w-[92%] max-w-7xl mx-auto h-14 rounded-full px-4 sm:px-6 transition-all duration-500 ${
        scrolled
          ? 'bg-[var(--color-bg-elevated)] backdrop-blur-xl shadow-[var(--nav-shadow)] border border-[var(--color-border)]'
          : 'bg-[var(--color-bg-subtle)] backdrop-blur-sm border border-transparent'
      }`}>

        {/* ── Left: Logo ── */}
        <div className="flex items-center">
          <img 
            className='h-10 md:h-11 opacity-90 transition-all duration-300 cursor-pointer' 
            style={{ filter: 'var(--logo-filter)' }} 
            src={logo.src} 
            alt="Logo" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
        </div>

        {/* ── Center: Centered Nav Links ── */}
        <ul className='hidden md:flex items-center gap-2 absolute left-1/2 -translate-x-1/2'>
          {navLinks.map((link) => (
            <li
              key={link.target}
              onClick={() => handleScroll(link.target)}
              className='relative cursor-pointer px-4 py-1.5 text-xs font-mono tracking-wider uppercase text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors duration-300 group'
            >
              <MagneticButton strength={0.2}>
                <span className="relative z-10">{link.label}</span>
              </MagneticButton>
              <span className='absolute bottom-0 left-4 right-4 h-[1.5px] bg-[var(--color-text)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center' />
            </li>
          ))}
        </ul>

        {/* ── Right: Theme Toggle & CTA ── */}
        <div className='hidden md:flex items-center gap-3'>
          {/* Theme Toggle Button with custom SVG icons */}
          <MagneticButton strength={0.3}>
            <button 
              onClick={toggleTheme}
              className='w-10 h-10 rounded-full flex items-center justify-center border border-[var(--color-border)] hover:bg-[var(--color-hover-bg)] text-[var(--color-text)] transition-colors duration-300'
              aria-label="Toggle Theme"
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-4 h-4" />}
            </button>
          </MagneticButton>

          {/* Let's Talk CTA */}
          <MagneticButton strength={0.25}>
            <button
              onClick={() => handleScroll('contact')}
              className='bg-[var(--color-accent)] text-[var(--color-accent-text)] h-10 px-6 rounded-full text-xs font-mono tracking-wider uppercase hover:opacity-85 active:scale-[0.97] transition-all duration-300 shadow-sm'
            >
              Let&apos;s Talk
            </button>
          </MagneticButton>
        </div>

        {/* ── Mobile Controls ── */}
        <div className='flex items-center gap-2 md:hidden'>
          <button 
            onClick={toggleTheme}
            className='w-9 h-9 rounded-full flex items-center justify-center border border-[var(--color-border)] hover:bg-[var(--color-hover-bg)] text-[var(--color-text)] transition-colors duration-300'
            aria-label="Toggle Theme"
          >
            {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={toggleMenu}
            className='h-9 w-9 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-text)] flex items-center justify-center hover:opacity-85 active:scale-95 transition-all duration-200'>
            <RiMenu3Fill className='text-base' />
          </button>
        </div>
      </div>


      {/* ══ MOBILE FULLSCREEN MENU ══ */}
      <div
        ref={menuRef}
        style={{ clipPath: 'inset(0 0 100% 0)' }}
        className='fixed inset-0 w-full h-screen bg-[var(--color-bg)] text-[var(--color-text)] z-50 flex flex-col'>

        {/* Mobile Menu Header */}
        <div className='flex justify-between items-center px-8 pt-6'>
          <img 
            className='h-10 opacity-90 transition-all duration-300' 
            style={{ filter: 'var(--logo-filter)' }} 
            src={logo.src} 
            alt="Logo" 
            onClick={() => { toggleMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          />
          <button
            onClick={toggleMenu}
            className='h-10 w-10 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-text)] flex items-center justify-center hover:opacity-85 active:scale-95 transition-all duration-200'>
            <IoCloseSharp className='text-xl' />
          </button>
        </div>

        {/* Mobile Menu Links */}
        <ul className='flex-1 flex flex-col items-center justify-center px-10 gap-4 text-center'>
          {[...navLinks, { label: "Let's Talk", target: 'contact' }].map((link, i) => (
            <li
              key={link.target + i}
              ref={(el) => (menuItemsRef.current[i] = el)}
              onClick={() => { handleScroll(link.target); toggleMenu(); }}
              className='cursor-pointer group'
            >
              <span
                className='text-[clamp(2.5rem,10vw,4.5rem)] font-black leading-[1.1] tracking-tight text-[var(--color-text-faint)] hover:text-[var(--color-text)] transition-colors duration-400'
                style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
              >
                {link.label}
              </span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Footer */}
        <div className='px-10 pb-10 flex justify-between items-end'>
          <div className='text-xs text-[var(--color-text-secondary)] tracking-wide'>
            <p>© 2025 Rahul</p>
          </div>
          <div className='text-xs text-[var(--color-text-secondary)] tracking-wide text-right'>
            <p>Available for work</p>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar