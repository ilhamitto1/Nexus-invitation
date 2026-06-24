import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { staggerContainer, scaleIn, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import SectionHeader from './ui/SectionHeader'

const galleryItems = [
  { id: 1, gradient: 'from-yellow-600 via-black to-yellow-900', ratio: 'aspect-video', shapes: 'geometric' },
  { id: 2, gradient: 'from-purple-900 via-gray-400 to-purple-950', ratio: 'aspect-[4/5]', shapes: 'circles' },
  { id: 3, gradient: 'from-blue-950 via-amber-700 to-blue-900', ratio: 'aspect-video', shapes: 'lines' },
  { id: 4, gradient: 'from-green-900 via-yellow-700 to-green-950', ratio: 'aspect-[4/5]', shapes: 'diamond' },
  { id: 5, gradient: 'from-red-950 via-amber-200 to-red-900', ratio: 'aspect-video', shapes: 'fan' },
  { id: 6, gradient: 'from-slate-950 via-blue-500 to-slate-900', ratio: 'aspect-[4/5]', shapes: 'grid' },
  { id: 7, gradient: 'from-gray-900 via-rose-400 to-gray-950', ratio: 'aspect-video', shapes: 'waves' },
  { id: 8, gradient: 'from-indigo-950 via-stone-200 to-indigo-900', ratio: 'aspect-[4/5]', shapes: 'triangles' },
  { id: 9, gradient: 'from-black via-emerald-600 to-black', ratio: 'aspect-video', shapes: 'hexagon' },
]

function GalleryArt({ item }: { item: (typeof galleryItems)[0] }) {
  return (
    <div className={`w-full h-full bg-gradient-to-br ${item.gradient} relative overflow-hidden`}>
      <svg className="absolute inset-0 w-full h-full opacity-40" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        {item.shapes === 'geometric' && (
          <rect x="20" y="20" width="60" height="60" fill="none" stroke="#C9A84C" strokeWidth="0.5" transform="rotate(45 50 50)" />
        )}
        {item.shapes === 'circles' && (
          <>
            <circle cx="50" cy="50" r="30" fill="none" stroke="#C0C0C0" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="18" fill="none" stroke="#C0C0C0" strokeWidth="0.3" />
          </>
        )}
        {item.shapes === 'diamond' && (
          <polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
        )}
        {item.shapes === 'hexagon' && (
          <polygon points="50,15 75,35 75,65 50,85 25,65 25,35" fill="none" stroke="#10B981" strokeWidth="0.5" />
        )}
      </svg>
    </div>
  )
}

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section ref={ref} className="section bg-primary">
      <Container>
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <SectionHeader title="NEXUS 2024" subtitle="Memories from Last Year" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {galleryItems.map((item) => (
              <motion.button
                key={item.id}
                variants={scaleIn}
                onClick={() => setLightbox(item.id)}
                className={`${item.ratio} overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 hover:scale-[1.02] cursor-pointer w-full`}
              >
                <GalleryArt item={item} />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </Container>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-gold"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <motion.div
              className="max-w-4xl w-full aspect-video"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <GalleryArt item={galleryItems.find((g) => g.id === lightbox)!} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
