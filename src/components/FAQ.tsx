import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import SectionHeader from './ui/SectionHeader'
import GoldFrame from './ui/GoldFrame'

const faqs = [
  {
    question: 'How do I receive my invitation confirmation?',
    answer:
      'After submitting your RSVP, you will receive a personalized digital invitation to your email within 24 hours, including your unique QR code for entry.',
  },
  {
    question: 'Is the event open to the public?',
    answer:
      'NEXUS Gala 2025 is an invitation-only event. All RSVPs are reviewed and confirmed by our organizing committee.',
  },
  {
    question: 'What is the dress code policy?',
    answer:
      'Black Tie is required. Our host team reserves the right to respectfully guide guests who do not comply.',
  },
  {
    question: 'Is photography permitted?',
    answer:
      'Personal photography is welcome. Professional equipment and filming requires prior media accreditation.',
  },
  {
    question: 'Are children permitted?',
    answer: 'NEXUS Gala is an adults-only (18+) event.',
  },
  {
    question: 'Will there be parking?',
    answer: 'Complimentary valet parking is available at The Meridian Tower.',
  },
  {
    question: 'Is there a coat check?',
    answer: 'Yes, a complimentary coat check is available on arrival.',
  },
  {
    question: 'How do I request accessibility accommodations?',
    answer:
      'Please note your requirements in the Special Requests field of the RSVP form.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="section bg-navy">
      <Container narrow>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <SectionHeader title="FREQUENTLY ASKED" />

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={fadeUp}>
                <GoldFrame
                  className={`transition-all duration-300 ${
                    openIndex === i ? 'border-gold/40 bg-surface/50' : 'border-white/5'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-4 sm:p-6 text-left"
                  >
                    <span className="font-body text-sm text-white/80">{faq.question}</span>
                    <span
                      className={`text-gold text-xl leading-none flex-shrink-0 transition-transform duration-300 ${
                        openIndex === i ? 'rotate-45' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-6 pb-4 sm:pb-6 font-body text-sm text-white/50 leading-relaxed border-t border-gold/10 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GoldFrame>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
