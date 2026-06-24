import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shirt, Star, Gift } from 'lucide-react'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import GoldFrame from './ui/GoldFrame'

const details = [
  {
    icon: Shirt,
    title: 'DRESS CODE',
    content: [
      'Black Tie Required',
      'Gentlemen: Black tuxedo or dark evening suit.',
      'Ladies: Floor-length evening gown or cocktail attire.',
    ],
  },
  {
    icon: Star,
    title: 'LANGUAGE',
    content: [
      'The evening will be conducted in English, Azerbaijani and Russian.',
      'Simultaneous translation available.',
    ],
  },
  {
    icon: Gift,
    title: 'GIFTS',
    content: [
      'In lieu of gifts, the NEXUS Foundation accepts donations to the "Future Leaders" scholarship fund.',
    ],
  },
]

export default function Details() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)

  return (
    <section ref={ref} className="section bg-charcoal dot-pattern">
      <Container>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {details.map((detail) => (
            <motion.div key={detail.title} variants={fadeUp}>
              <GoldFrame className="p-6 sm:p-8 text-center h-full transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold/5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-5 sm:mb-6">
                  <detail.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-body text-xs tracking-[0.35em] text-gold mb-3 sm:mb-4">{detail.title}</h3>
                <div className="gold-divider-short mb-5 sm:mb-6" />
                <div className="font-body text-sm text-white/60 leading-relaxed space-y-3">
                  {detail.content.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </GoldFrame>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
