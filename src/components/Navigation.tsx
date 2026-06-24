import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Program', href: '#program' },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Venue', href: '#venue' },
  { label: 'RSVP', href: '#rsvp' },
]

const sections = ['program', 'speakers', 'venue', 'rsvp', 'about', 'countdown']

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) {
      document.body.classList.remove('menu-open')
      return
    }

    document.body.classList.add('menu-open')
    const scrollY = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${scrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'

    return () => {
      document.body.classList.remove('menu-open')
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.left = ''
      document.body.style.right = ''
      document.body.style.width = ''
      window.scrollTo(0, scrollY)
    }
  }, [mobileOpen])

  useEffect(() => {
    const handleScroll = () => {
      if (mobileOpen) return
      setScrolled(window.scrollY > 50)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0)

      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) current = id
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [mobileOpen])

  const scrollTo = useCallback((href: string) => {
    const id = href.replace('#', '')
    setMobileOpen(false)
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    })
  }, [])

  const mobileMenu = (
    <AnimatePresence>
      {mobileOpen && (
        <motion.div
          className="fixed inset-0 md:hidden"
          style={{ zIndex: 9998 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Solid backdrop — blocks all content behind */}
          <div className="absolute inset-0 bg-[#050A1A]" />

          {/* Subtle pattern */}
          <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

          {/* Top/bottom gold lines */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          <div className="relative z-10 flex flex-col items-center justify-center h-full gap-7 px-8 pt-16 pb-8">
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-2xl font-display text-gold tracking-[0.25em] py-2 w-full text-center border-b border-gold/10 last:border-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.button
              onClick={() => scrollTo('#rsvp')}
              className="btn-gold mt-4 w-full max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              ATTEND →
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gold origin-left"
        style={{ zIndex: mobileOpen ? 9997 : 60, transform: `scaleX(${scrollProgress / 100})` }}
      />

      <header
        className={`fixed top-0.5 left-0 right-0 transition-all duration-500 ${
          scrolled || mobileOpen ? 'bg-primary/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        style={{ zIndex: 9999 }}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-4">
          <button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-2 min-w-0"
            aria-label="Go to top"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold animate-spin-slow flex-shrink-0" fill="currentColor">
              <polygon points="12,2 22,12 12,22 2,12" opacity="0.3" />
              <polygon points="12,6 18,12 12,18 6,12" />
            </svg>
            <span className="font-display text-gold tracking-[0.2em] text-xs sm:text-sm truncate">
              NEXUS 2025
            </span>
          </button>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`nav-link ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
              >
                {link.label}
              </button>
            ))}
            <button onClick={() => scrollTo('#rsvp')} className="btn-gold !w-auto text-xs py-2 px-5 lg:px-6">
              ATTEND →
            </button>
          </div>

          <button
            className="md:hidden text-gold p-2 -mr-2 flex-shrink-0 relative"
            style={{ zIndex: 10000 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {typeof document !== 'undefined' && createPortal(mobileMenu, document.body)}
    </>
  )
}
