import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { fadeUp, inViewOptions } from '../lib/animations'
import Container from './ui/Container'

const testimonials = [
  {
    quote:
      'NEXUS Gala 2024 was the most transformative evening of my year. The caliber of conversations was unlike anything I\'ve experienced.',
    author: 'Elena Marchetti',
    role: 'Managing Director, Apex Ventures',
  },
  {
    quote:
      'An event that genuinely changed the trajectory of my company. I signed our Series B on the dance floor.',
    author: 'James Weatherford',
    role: 'CEO, Lyra Systems',
  },
  {
    quote:
      'The organizers have created something rare: an event with soul. Every detail whispered excellence.',
    author: 'Nadia Yusupova',
    role: 'Cultural Director, The Meridian Foundation',
  },
  {
    quote:
      'I attend dozens of galas per year. NEXUS is the only one I clear my calendar for weeks in advance.',
    author: 'Robert Ashworth',
    role: 'Partner, Blackwood & Associates',
  },
  {
    quote: 'The keynote by Dr. Chen alone was worth the flight from London.',
    author: 'Priya Sharma',
    role: 'Head of Innovation, Atlas Global',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || !isInView) return
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [paused, isInView])

  return (
    <section
      ref={ref}
      className="section bg-charcoal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container narrow>
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeUp}
          className="text-center"
        >
          <div className="gold-divider mb-8 sm:mb-10" />

          <div className="min-h-[180px] sm:min-h-[200px] flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto"
              >
                <p className="font-display italic text-lg sm:text-xl md:text-2xl text-white/85 leading-relaxed mb-6 sm:mb-8">
                  &ldquo;{testimonials[current].quote}&rdquo;
                </p>
                <p className="font-display text-gold text-base sm:text-lg">{testimonials[current].author}</p>
                <p className="font-body text-xs sm:text-sm text-white/40 mt-1">{testimonials[current].role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 sm:gap-3 mt-8 sm:mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-gold w-6 sm:w-8' : 'bg-white/20 w-2'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <div className="gold-divider mt-8 sm:mt-10" />
        </motion.div>
      </Container>
    </section>
  )
}
