import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [year, setYear] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.body.classList.add('preloader-active')

    const yearInterval = setInterval(() => {
      setYear((prev) => {
        const next = prev + Math.ceil((2025 - prev) / 8)
        return next >= 2025 ? 2025 : next
      })
    }, 30)

    const timer = setTimeout(() => {
      clearInterval(yearInterval)
      setYear(2025)
      setVisible(false)
      document.body.classList.remove('preloader-active')
      document.body.style.overflowY = 'auto'
      onComplete()
    }, 3500)

    return () => {
      clearInterval(yearInterval)
      clearTimeout(timer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black px-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <svg viewBox="0 0 400 80" className="w-48 sm:w-64 md:w-96 mb-6" aria-label="NEXUS">
            <text
              x="50%"
              y="60"
              textAnchor="middle"
              className="font-display fill-none stroke-gold stroke-[1.5]"
              style={{
                fontSize: 'clamp(36px, 10vw, 60px)',
                letterSpacing: '0.3em',
                strokeDasharray: 1000,
                strokeDashoffset: 1000,
                animation: 'stroke-draw 2s ease forwards',
              }}
            >
              NEXUS
            </text>
          </svg>

          <div className="font-display text-2xl sm:text-3xl text-gold tracking-widest mb-6 tabular-nums">
            {year}
          </div>

          <div className="preloader-line mb-8" />

          <p className="font-display italic text-white/85 text-base sm:text-lg md:text-xl text-center tracking-wide">
            A Night of Vision
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
