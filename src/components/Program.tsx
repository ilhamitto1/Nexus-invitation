import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import SectionHeader from './ui/SectionHeader'
import { useMediaQuery } from '../hooks/useMediaQuery'

const timelineItems = [
  { time: '19:00', title: 'Arrival & Cocktails', duration: '30 min' },
  { time: '19:30', title: 'Welcome Ceremony', duration: '15 min' },
  { time: '20:00', title: 'Keynote: The Next Decade', duration: '45 min' },
  { time: '20:30', title: 'Awards: Excellence in Tech', duration: '60 min' },
  { time: '21:30', title: 'Gala Dinner Begins', duration: '60 min' },
  { time: '22:30', title: 'Live Performance: Echoes of Tomorrow', duration: '30 min' },
  { time: '23:00', title: 'Networking & After Party', duration: '60 min' },
  { time: '00:00', title: 'Closing Ceremony', duration: '15 min' },
]

function TimelineCard({
  item,
  active,
  isLast,
  isMobile,
}: {
  item: (typeof timelineItems)[0]
  active: boolean
  isLast: boolean
  isMobile: boolean
}) {
  return (
    <div className={`relative ${isMobile ? 'pl-0' : 'flex-shrink-0 w-72 snap-center'}`}>
      {isMobile ? (
        <div className="flex flex-col items-center">
          <span className="font-mono text-gold text-sm tracking-wider mb-3">{item.time}</span>
          <div className={`timeline-card w-full ${active ? 'timeline-card-active' : ''}`}>
            <h3 className="font-display text-lg sm:text-xl text-white mb-2">{item.title}</h3>
            <span className="font-body text-xs text-white/40 tracking-wider">{item.duration}</span>
          </div>
          {!isLast && <div className="w-px h-8 bg-gradient-to-b from-gold/50 to-gold/10 my-2" />}
        </div>
      ) : (
        <>
          <div className="text-center mb-4">
            <span className="font-mono text-gold text-sm tracking-wider">{item.time}</span>
            <div className="w-px h-8 bg-gradient-to-b from-gold/50 to-gold/20 mx-auto my-2" />
            <div className={`w-2 h-2 rounded-full mx-auto ${active ? 'bg-gold' : 'bg-gold/30'}`} />
          </div>
          <div className={`timeline-card h-full ${active ? 'timeline-card-active' : ''}`}>
            <h3 className="font-display text-lg text-white mb-2">{item.title}</h3>
            <span className="font-body text-xs text-white/40 tracking-wider">{item.duration}</span>
          </div>
        </>
      )}
    </div>
  )
}

export default function Program() {
  const ref = useRef(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, inViewOptions)
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [activeIndex, setActiveIndex] = useState(0)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    })
  }

  const handleScroll = () => {
    if (!scrollRef.current || isMobile) return
    const cardWidth = 300
    setActiveIndex(Math.min(Math.round(scrollRef.current.scrollLeft / cardWidth), timelineItems.length - 1))
  }

  return (
    <section id="program" ref={ref} className="section bg-primary overflow-hidden">
      <Container>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <SectionHeader title="THE PROGRAM" subtitle="One Night. Eight Unforgettable Acts." />

          {!isMobile && (
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8 max-w-4xl mx-auto">
              <button
                onClick={() => scroll('left')}
                className="p-2 border border-gold/30 text-gold hover:bg-gold/10 transition-colors flex-shrink-0"
                aria-label="Scroll left"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
              <button
                onClick={() => scroll('right')}
                className="p-2 border border-gold/30 text-gold hover:bg-gold/10 transition-colors flex-shrink-0"
                aria-label="Scroll right"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          <motion.div variants={fadeUp}>
            {isMobile ? (
              <div className="max-w-md mx-auto flex flex-col items-center">
                <div className="w-px h-6 bg-gold/30 mb-2" />
                {timelineItems.map((item, i) => (
                  <TimelineCard
                    key={item.time}
                    item={item}
                    active={activeIndex === i}
                    isLast={i === timelineItems.length - 1}
                    isMobile
                  />
                ))}
              </div>
            ) : (
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto hide-scrollbar gap-6 pb-4 snap-x snap-mandatory px-2"
              >
                {timelineItems.map((item, i) => (
                  <TimelineCard
                    key={item.time}
                    item={item}
                    active={activeIndex === i}
                    isLast={i === timelineItems.length - 1}
                    isMobile={false}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
