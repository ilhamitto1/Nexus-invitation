import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { staggerContainer, scaleIn, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import SectionHeader from './ui/SectionHeader'
import { useMediaQuery } from '../hooks/useMediaQuery'

const speakers = [
  {
    name: 'Aiden Volkov',
    title: 'Founder & CEO, NovaTech Industries',
    initials: 'AV',
    quote: 'The future belongs to those who build it with intention.',
    avatarClass: 'bg-[radial-gradient(circle_at_30%_40%,#7C3AED,#1E1B4B)]',
    pattern: 'triangles',
  },
  {
    name: 'Leila Aghayeva',
    title: 'Chief Innovation Officer, Meridian Capital',
    initials: 'LA',
    quote: 'Capital without vision is just numbers. We invest in both.',
    avatarClass: 'bg-[linear-gradient(135deg,#C9A84C,#8B6914)]',
    pattern: 'hexagon',
  },
  {
    name: 'Marcus Chen',
    title: 'Global Director, Future Finance Forum',
    initials: 'MC',
    quote: 'Finance is the language. Innovation is the poetry.',
    avatarClass: 'bg-[linear-gradient(135deg,#0EA5E9,#0F3460)]',
    pattern: 'angular',
  },
  {
    name: 'Sophia Eriksson',
    title: 'Founder, Nexus AI Labs',
    initials: 'SE',
    quote: 'Every algorithm we build is a mirror of our values.',
    avatarClass: 'bg-[linear-gradient(135deg,#E8B4B8,#9B4D6A)]',
    pattern: 'curves',
  },
  {
    name: 'Dmitri Kasparov',
    title: 'Minister of Digital Development',
    initials: 'DK',
    quote: 'Governance must evolve as fast as the technology it governs.',
    avatarClass: 'bg-[linear-gradient(135deg,#1E3A5F,#0A0A0A)]',
    pattern: 'stars',
  },
  {
    name: 'Amara Osei',
    title: 'Author & Futurist, "The Coming Civilization"',
    initials: 'AO',
    quote: 'The greatest currency of the next century is imagination.',
    avatarClass: 'bg-[radial-gradient(circle_at_50%_50%,#8B6914,#3D2914)]',
    pattern: 'circles',
  },
]

function SpeakerAvatar({ speaker }: { speaker: (typeof speakers)[0] }) {
  return (
    <div
      className={`w-24 h-24 sm:w-[120px] sm:h-[120px] rounded-full mx-auto mb-5 sm:mb-6 flex items-center justify-center relative overflow-hidden ${speaker.avatarClass}`}
    >
      <span className="font-display text-xl sm:text-2xl text-white/90 relative z-10">{speaker.initials}</span>
      <svg className="absolute inset-0 w-full h-full opacity-30" aria-hidden="true" viewBox="0 0 120 120">
        {speaker.pattern === 'hexagon' && (
          <polygon points="60,20 90,40 90,80 60,100 30,80 30,40" fill="none" stroke="#fff" strokeWidth="1" />
        )}
        {speaker.pattern === 'curves' && (
          <path d="M10,60 Q60,10 110,60 Q60,110 10,60" fill="none" stroke="#fff" strokeWidth="0.5" />
        )}
        {speaker.pattern === 'circles' && (
          <>
            <circle cx="60" cy="60" r="40" fill="none" stroke="#fff" strokeWidth="0.5" />
            <circle cx="60" cy="60" r="25" fill="none" stroke="#fff" strokeWidth="0.5" />
          </>
        )}
      </svg>
    </div>
  )
}

function SpeakerCard({ speaker }: { speaker: (typeof speakers)[0] }) {
  const [flipped, setFlipped] = useState(false)
  const isMobile = useMediaQuery('(max-width: 767px)')

  return (
    <motion.div variants={scaleIn} className="h-72 sm:h-80">
      <div
        className={`flip-card h-full ${flipped && isMobile ? 'flipped' : ''}`}
        onClick={() => isMobile && setFlipped(!flipped)}
        role={isMobile ? 'button' : undefined}
        tabIndex={isMobile ? 0 : undefined}
        onKeyDown={(e) => isMobile && e.key === 'Enter' && setFlipped(!flipped)}
      >
        <div className="flip-card-inner h-full">
          <div className="flip-card-front gold-frame bg-surface p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <SpeakerAvatar speaker={speaker} />
            <h3 className="font-display text-lg sm:text-xl text-white mb-2">{speaker.name}</h3>
            <p className="font-body text-xs sm:text-sm text-white/50 leading-relaxed">{speaker.title}</p>
          </div>
          <div className="flip-card-back gold-frame bg-surface p-6 sm:p-8 flex flex-col items-center justify-center text-center border-gold/40">
            <p className="font-display italic text-base sm:text-lg text-white/85 mb-6 sm:mb-8 leading-relaxed">
              &ldquo;{speaker.quote}&rdquo;
            </p>
            <span className="text-gold text-xs tracking-widest">VIEW PROFILE →</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Speakers() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)

  return (
    <section id="speakers" ref={ref} className="section bg-charcoal">
      <Container>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <SectionHeader
            title="VISIONARIES OF THE NIGHT"
            subtitle="The minds shaping tomorrow, recognized today."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {speakers.map((speaker) => (
              <SpeakerCard key={speaker.name} speaker={speaker} />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
