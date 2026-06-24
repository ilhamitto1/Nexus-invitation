import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { slideLeft, slideRight, inViewOptions } from '../lib/animations'
import Container from './ui/Container'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)

  const scrollTo = () => {
    document.getElementById('program')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" ref={ref} className="section bg-navy overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="text-center lg:text-left"
          >
            <div className="flex flex-col items-center lg:items-start mb-6">
              <p className="font-body text-xs tracking-[0.35em] text-gold/60 mb-2">EST.</p>
              <div className="gold-divider-short mb-4" />
              <p className="font-display text-7xl sm:text-8xl md:text-9xl text-gold/20 leading-none">01</p>
            </div>

            <h2 className="section-title lg:!text-left mb-6 sm:mb-8">NEXUS GALA</h2>

            <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed mb-4 text-balance">
              For the first time in the Caspian region, the most visionary leaders in
              technology, finance, and culture gather under one roof. An evening of
              recognition, connection, and inspiration that transcends the ordinary.
            </p>
            <p className="font-display italic text-lg sm:text-xl text-white/85 mb-2">
              This is not merely an event.
            </p>
            <p className="font-display text-xl sm:text-2xl text-gold mb-8 sm:mb-10">
              This is a declaration.
            </p>
            <div className="flex justify-center lg:justify-start">
              <button onClick={scrollTo} className="btn-outline !w-auto text-xs">
                LEARN MORE ↓
              </button>
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex justify-center"
          >
            <svg viewBox="0 0 400 400" className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] h-auto" aria-hidden="true">
              <circle cx="200" cy="200" r="180" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3" className="origin-center animate-rotate-slow" style={{ transformOrigin: '200px 200px' }} />
              <circle cx="200" cy="200" r="140" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.5" />
              <circle cx="200" cy="200" r="100" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.7" className="animate-pulse-slow" />
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180
                return (
                  <line
                    key={i}
                    x1={200 + Math.cos(angle) * 60}
                    y1={200 + Math.sin(angle) * 60}
                    x2={200 + Math.cos(angle) * 160}
                    y2={200 + Math.sin(angle) * 160}
                    stroke="#C9A84C"
                    strokeWidth="0.5"
                    opacity="0.2"
                  />
                )
              })}
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = ((i * 30 - 90) * Math.PI) / 180
                return <circle key={i} cx={200 + Math.cos(angle) * 120} cy={200 + Math.sin(angle) * 120} r="4" fill="#C9A84C" opacity="0.6" />
              })}
              <polygon points="200,80 220,200 200,320 180,200" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.4" />
            </svg>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
