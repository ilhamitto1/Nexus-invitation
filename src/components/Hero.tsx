import { useRef, useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SymmetricCorners from './ui/SymmetricCorners'

interface Particle {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
}

function MagneticButton({
  children,
  onClick,
  variant = 'gold',
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'gold' | 'outline'
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handleMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setOffset({
      x: (e.clientX - cx) * 0.12,
      y: (e.clientY - cy) * 0.12,
    })
  }, [])

  const handleLeave = () => setOffset({ x: 0, y: 0 })

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className={variant === 'gold' ? 'btn-gold' : 'btn-outline'}
    >
      {children}
    </motion.button>
  )
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animFrameRef = useRef<number>(0)
  const [lineWidth, setLineWidth] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setLineWidth(100), 700)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0

    const initParticles = (count: number) => {
      particlesRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.2,
      }))
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = window.innerWidth < 768 ? 30 : 80
      if (particlesRef.current.length !== count) initParticles(count)
    }

    resize()
    window.addEventListener('resize', resize)

    let running = true

    const animate = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)

      particlesRef.current.forEach((p) => {
        p.y -= p.speed
        if (p.y < 0) {
          p.y = height
          p.x = Math.random() * width
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`
        ctx.fill()
      })

      animFrameRef.current = requestAnimationFrame(animate)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(animFrameRef.current)
      } else {
        running = true
        animate()
      }
    }

    document.addEventListener('visibilitychange', handleVisibility)
    animate()

    return () => {
      running = false
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#050A1A] pt-16"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />

      <div className="absolute top-1/4 -left-20 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[rgba(88,28,135,0.25)] blur-3xl animate-orb-1 pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[rgba(201,168,76,0.12)] blur-3xl animate-orb-2 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[rgba(15,52,96,0.35)] blur-3xl animate-orb-3 pointer-events-none" />

      <SymmetricCorners />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <motion.svg
          viewBox="0 0 60 60"
          className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-6 sm:mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <polygon points="30,5 55,30 30,55 5,30" fill="none" stroke="#C9A84C" strokeWidth="1" className="stroke-draw" />
          <polygon points="30,15 45,30 30,45 15,30" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.6" className="stroke-draw" style={{ animationDelay: '0.3s' }} />
        </motion.svg>

        <motion.h1
          className="hero-title mb-3 sm:mb-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          NEXUS
        </motion.h1>

        <motion.div
          className="gold-divider mb-4 sm:mb-5"
          style={{ width: lineWidth ? `min(12rem, ${lineWidth}%)` : 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        />

        <motion.p
          className="font-body text-xs sm:text-sm tracking-[0.4em] sm:tracking-ultra text-white/60 mb-4 sm:mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          GALA 2025
        </motion.p>

        <motion.p
          className="font-display italic text-lg sm:text-xl md:text-[28px] text-white/85 mb-6 sm:mb-8 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          A Night of Vision
        </motion.p>

        <motion.p
          className="font-body text-[11px] sm:text-[13px] tracking-[0.2em] sm:tracking-[0.3em] text-white/50 mb-8 sm:mb-12 px-2 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          December 12th, 2025
          <span className="hidden sm:inline"> &nbsp;·&nbsp; </span>
          <span className="block sm:inline mt-1 sm:mt-0">The Meridian Tower, Baku</span>
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-md sm:max-w-none mx-auto"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
        >
          <MagneticButton onClick={() => scrollTo('rsvp')}>RSVP NOW</MagneticButton>
          <MagneticButton variant="outline" onClick={() => scrollTo('program')}>
            VIEW PROGRAM
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 text-gold/50"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={24} className="sm:w-7 sm:h-7" />
      </motion.div>
    </section>
  )
}
