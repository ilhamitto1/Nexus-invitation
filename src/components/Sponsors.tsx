import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'

const titleSponsors = [
  { name: 'NovaTech Industries', mark: '◆', color: '#7C3AED' },
  { name: 'Meridian Capital', mark: '◇', color: '#C9A84C' },
  { name: 'Apex Ventures', mark: '▲', color: '#0EA5E9' },
]

const supportingSponsors = [
  { name: 'Atlas Global', mark: '○' },
  { name: 'Lyra Systems', mark: '□' },
  { name: 'Blackwood', mark: '◈' },
  { name: 'Future Finance', mark: '◎' },
  { name: 'Caspian Holdings', mark: '▽' },
  { name: 'Nexus AI', mark: '⬡' },
]

function SponsorLogo({
  name,
  mark,
  color,
  large = false,
}: {
  name: string
  mark: string
  color?: string
  large?: boolean
}) {
  const parts = name.split(' ')
  return (
    <div
      className={`flex items-center justify-center gap-2 sm:gap-3 text-white/40 hover:text-white transition-all duration-300 group ${
        large ? 'px-4 sm:px-8' : 'px-3 sm:px-4'
      }`}
    >
      <span
        className={`transition-colors duration-300 group-hover:text-[var(--hover-color,#C9A84C)] ${
          large ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
        }`}
        style={{ '--hover-color': color } as React.CSSProperties}
      >
        {mark}
      </span>
      <div className="text-center sm:text-left">
        <p className={`font-display tracking-widest ${large ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'}`}>
          {parts[0]}
        </p>
        {parts.length > 1 && (
          <p className="font-body text-[10px] sm:text-xs text-white/30 group-hover:text-white/60 transition-colors">
            {parts.slice(1).join(' ')}
          </p>
        )}
      </div>
    </div>
  )
}

export default function Sponsors() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const marqueeItems = [...supportingSponsors, ...supportingSponsors]

  return (
    <section ref={ref} className="section bg-primary/80 overflow-hidden">
      <Container>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <motion.div
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 mb-12 sm:mb-16 justify-items-center"
          >
            {titleSponsors.map((sponsor) => (
              <SponsorLogo key={sponsor.name} {...sponsor} large color={sponsor.color} />
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-primary/90 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-primary/90 to-transparent z-10" />
            <div className="flex animate-marquee w-max">
              {marqueeItems.map((sponsor, i) => (
                <SponsorLogo key={`${sponsor.name}-${i}`} {...sponsor} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
