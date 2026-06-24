import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Mic2, Building2, Clock } from 'lucide-react'
import { useCounter } from '../hooks/useCounter'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'ATTENDEES' },
  { icon: Mic2, value: 40, suffix: '+', label: 'SPEAKERS' },
  { icon: Building2, value: 1, suffix: '', label: 'ICONIC VENUE' },
  { icon: Clock, value: 8, suffix: '', label: 'HOURS OF NETWORKING' },
]

function StatCard({
  icon: Icon,
  value,
  suffix,
  label,
  index,
  isInView,
}: {
  icon: typeof Users
  value: number
  suffix: string
  label: string
  index: number
  isInView: boolean
}) {
  const count = useCounter(value, isInView, 2000, index * 200)

  return (
    <motion.div
      variants={fadeUp}
      className="text-center p-5 sm:p-8 rounded-lg transition-all duration-300 hover:scale-[1.03] hover:bg-white/10"
    >
      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white mx-auto mb-4 sm:mb-6" strokeWidth={1.5} />
      <div className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-2 tabular-nums">
        {count}{suffix}
      </div>
      <div className="font-body text-[10px] sm:text-xs tracking-[0.3em] text-white/70">
        {label}
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)

  return (
    <section ref={ref} className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gold to-gold-dark" />
      <div className="absolute inset-0 bg-black/40" />

      <Container>
        <motion.div
          className="relative grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} isInView={isInView} />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
