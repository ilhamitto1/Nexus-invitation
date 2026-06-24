import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { slideLeft, slideRight, inViewOptions } from '../lib/animations'

function TowerIllustration() {
  const windows = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    delay: (i % 8) * 0.5,
  }))

  return (
    <div className="relative w-full h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[500px] bg-gradient-to-b from-[#0a1628] to-[#050A1A] overflow-hidden flex items-end justify-center">
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-0.5 h-0.5 bg-white rounded-full"
          style={{
            left: `${10 + (i % 6) * 15}%`,
            top: `${5 + Math.floor(i / 6) * 8}%`,
            opacity: 0.3 + (i % 5) * 0.1,
          }}
        />
      ))}

      <div className="relative flex flex-col items-center pb-16 sm:pb-20">
        <div className="grid grid-cols-6 gap-1 w-fit">
          {windows.map((w) => (
            <div
              key={w.id}
              className="w-2.5 h-3 sm:w-3 sm:h-4 bg-gold/60 window-flicker"
              style={{ animationDelay: `${w.delay}s` }}
            />
          ))}
        </div>
        <div
          className="w-0 h-0 border-l-[48px] sm:border-l-[64px] border-r-[48px] sm:border-r-[64px] border-b-[30px] sm:border-b-[40px] border-l-transparent border-r-transparent border-b-gold/20 -mt-px"
          aria-hidden="true"
        />
      </div>

      <svg className="absolute bottom-0 w-full h-16 sm:h-20" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,80 L0,60 L50,50 L100,55 L150,40 L200,45 L250,35 L300,50 L350,30 L400,45 L400,80 Z" fill="#0A0A0A" opacity="0.8" />
      </svg>
    </div>
  )
}

export default function Venue() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)

  const openMaps = () => {
    window.open('https://maps.google.com/?q=40.4093,49.8671', '_blank')
  }

  return (
    <section id="venue" ref={ref} className="overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <motion.div variants={slideLeft} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <TowerIllustration />
        </motion.div>

        <motion.div
          variants={slideRight}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="bg-navy flex items-center section"
        >
          <div className="w-full max-w-xl mx-auto px-4 sm:px-6 lg:px-12 text-center lg:text-left">
            <h2 className="section-title lg:!text-left mb-5 sm:mb-6">THE MERIDIAN TOWER</h2>
            <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed mb-6 sm:mb-8">
              Soaring 52 floors above the Caspian Sea, The Meridian Tower is Baku&apos;s
              most iconic architectural landmark. The Grand Ballroom on Floor 47 offers
              panoramic 360° views of the city and sea — the perfect stage for an unforgettable evening.
            </p>

            <div className="gold-divider lg:mx-0 mb-6 sm:mb-8" />

            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-10">
              {[
                { value: '47th Floor', label: 'Grand Ballroom' },
                { value: '500 Guests', label: 'Capacity' },
                { value: '360° Views', label: 'Panoramic' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="font-display text-gold text-xs sm:text-sm md:text-base leading-tight">{item.value}</p>
                  <p className="font-body text-[10px] sm:text-xs text-white/40 mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <button onClick={openMaps} className="btn-gold sm:!w-auto">GET DIRECTIONS</button>
              <button className="btn-outline sm:!w-auto">VIRTUAL TOUR</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
