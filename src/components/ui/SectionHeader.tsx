import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/animations'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export default function SectionHeader({ title, subtitle, className = '' }: SectionHeaderProps) {
  return (
    <motion.div variants={fadeUp} className={`text-center mb-12 md:mb-16 ${className}`}>
      <h2 className="section-title">{title}</h2>
      <div className="gold-divider" />
      {subtitle && (
        <p className="font-body text-sm md:text-base text-white/60 tracking-wide max-w-xl mx-auto px-2">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
