import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCountdown } from '../hooks/useCountdown'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import GoldFrame from './ui/GoldFrame'

interface TimeUnitProps {
  value: number
  label: string
  flip?: boolean
}

function TimeUnit({ value, label, flip }: TimeUnitProps) {
  return (
    <GoldFrame className="p-4 sm:p-6 md:p-8 text-center hover:shadow-lg hover:shadow-gold/10 transition-shadow duration-300 h-full flex flex-col justify-center">
      <div
        className={`font-display text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] text-gold tabular-nums leading-none ${
          flip ? 'flip-tick' : ''
        }`}
        style={{ perspective: '200px' }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div className="font-body text-[10px] sm:text-[11px] tracking-[0.35em] text-white/40 mt-2 sm:mt-3 uppercase">
        {label}
      </div>
    </GoldFrame>
  )
}

export default function Countdown() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const { days, hours, minutes, seconds } = useCountdown()
  const [prevSeconds, setPrevSeconds] = useState(seconds)
  const [flipSeconds, setFlipSeconds] = useState(false)

  useEffect(() => {
    if (seconds !== prevSeconds) {
      setFlipSeconds(true)
      setPrevSeconds(seconds)
      const timer = setTimeout(() => setFlipSeconds(false), 600)
      return () => clearTimeout(timer)
    }
  }, [seconds, prevSeconds])

  return (
    <section id="countdown" ref={ref} className="section bg-[#0D0D0D] grid-pattern">
      <Container narrow>
        <motion.div
          className="text-center"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.p
            variants={fadeUp}
            className="font-body text-[10px] sm:text-xs tracking-[0.35em] text-white/50 mb-8 sm:mb-12 uppercase"
          >
            The Event Begins In
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-12"
          >
            <TimeUnit value={days} label="Days" />
            <TimeUnit value={hours} label="Hours" />
            <TimeUnit value={minutes} label="Minutes" />
            <TimeUnit value={seconds} label="Seconds" flip={flipSeconds} />
          </motion.div>

          <motion.div variants={fadeUp} className="gold-divider" />
          <motion.p
            variants={fadeUp}
            className="font-body text-xs sm:text-sm tracking-[0.25em] text-white/50 mt-5 sm:mt-6"
          >
            December 12, 2025 · 19:00 Baku Time
          </motion.p>
        </motion.div>
      </Container>
    </section>
  )
}
