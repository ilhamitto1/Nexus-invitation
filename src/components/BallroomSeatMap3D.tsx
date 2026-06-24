import { Suspense, useState, useMemo, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import {
  generateBallroomLayout,
  ZONE_LABELS,
  ZONE_COLORS,
  formatSeatLabel,
  type SeatZone,
} from '../lib/ballroomLayout'
import BallroomScene3D from './ballroom/BallroomScene3D'

interface BallroomSeatMap3DProps {
  guestCount: number
  selectedSeats: string[]
  onSelectionChange: (seatIds: string[]) => void
  error?: string
}

function Loader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#060a14]">
      <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin mb-4" />
      <p className="font-body text-xs tracking-widest text-white/40">Loading Ballroom...</p>
    </div>
  )
}

export default function BallroomSeatMap3D({
  guestCount,
  selectedSeats,
  onSelectionChange,
  error,
}: BallroomSeatMap3DProps) {
  const { seats: allSeats } = useMemo(() => generateBallroomLayout(), [])
  const [hoveredSeat, setHoveredSeat] = useState<string | null>(null)

  const handleSeatClick = useCallback(
    (seatId: string) => {
      const seat = allSeats.find((s) => s.id === seatId)
      if (!seat || seat.status === 'occupied') return

      if (selectedSeats.includes(seatId)) {
        onSelectionChange(selectedSeats.filter((id) => id !== seatId))
        return
      }

      if (selectedSeats.length >= guestCount) {
        if (guestCount === 1) {
          onSelectionChange([seatId])
        } else {
          onSelectionChange([...selectedSeats.slice(1), seatId])
        }
        return
      }

      onSelectionChange([...selectedSeats, seatId])
    },
    [allSeats, guestCount, selectedSeats, onSelectionChange]
  )

  const selectedDetails = selectedSeats
    .map((id) => allSeats.find((s) => s.id === id))
    .filter(Boolean)

  const hoveredDetail = hoveredSeat ? allSeats.find((s) => s.id === hoveredSeat) : null

  const occupied = allSeats.filter((s) => s.status === 'occupied').length
  const available = allSeats.length - occupied

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
        <div>
          <p className="font-body text-[10px] sm:text-xs tracking-[0.25em] text-white/50 uppercase">
            Grand Ballroom · Floor 47 · 3D View
          </p>
          <p className="font-display text-lg sm:text-xl text-gold mt-1">Select Your Seat</p>
        </div>
        <p className="font-body text-xs text-white/40">
          <span className="text-gold">{guestCount}</span> seat{guestCount > 1 ? 's' : ''} needed ·{' '}
          <span className="text-white/70">{selectedSeats.length}/{guestCount}</span> selected
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-4 text-[10px] sm:text-xs tracking-wider">
        {(['vip', 'premium', 'standard'] as SeatZone[]).map((zone) => (
          <span key={zone} className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-sm border"
              style={{ borderColor: ZONE_COLORS[zone], backgroundColor: `${ZONE_COLORS[zone]}44` }}
            />
            <span className="text-white/50">{ZONE_LABELS[zone]}</span>
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gold border border-gold-light" />
          <span className="text-white/50">Selected</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#1e1e2e] border border-gray-700" />
          <span className="text-white/50">Occupied</span>
        </span>
      </div>

      {/* 3D Canvas */}
      <div
        className="relative rounded-sm border border-gold/20 overflow-hidden bg-[#040810]"
        style={{ height: 'clamp(320px, 55vw, 520px)' }}
      >
        <Suspense fallback={<Loader />}>
          <Canvas
            shadows
            camera={{ position: [0, 11, 14], fov: 50 }}
            gl={{ antialias: true, alpha: false }}
            dpr={[1, 1.5]}
          >
            <color attach="background" args={['#040810']} />
            <fog attach="fog" args={['#040810', 15, 35]} />
            <BallroomScene3D
              selectedSeats={selectedSeats}
              onSeatClick={handleSeatClick}
              onHover={setHoveredSeat}
            />
          </Canvas>
        </Suspense>

        {/* Hover tooltip */}
        <AnimatePresence>
          {hoveredDetail && hoveredDetail.status !== 'occupied' && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-56 pointer-events-none"
            >
              <div className="bg-black/80 border border-gold/30 px-3 py-2 backdrop-blur-sm">
                <p className="font-display text-gold text-sm">{formatSeatLabel(hoveredDetail)}</p>
                <p className="font-body text-[10px] text-white/50 mt-0.5">{ZONE_LABELS[hoveredDetail.zone]}</p>
                <p className="font-body text-[10px] text-white/30 mt-1">Click to select</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls hint */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center pointer-events-none">
          <p className="font-body text-[10px] text-white/25 tracking-widest bg-black/40 px-3 py-1">
            DRAG TO ROTATE · SCROLL TO ZOOM · TAP SEAT TO SELECT
          </p>
        </div>
      </div>

      {/* Selection summary */}
      <AnimatePresence>
        {selectedDetails.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="mt-4 p-4 border border-gold/25 bg-gold/5"
          >
            <p className="font-body text-xs tracking-widest text-gold/70 mb-2 uppercase">Your Selection</p>
            <div className="flex flex-wrap gap-2">
              {selectedDetails.map((seat) => seat && (
                <span
                  key={seat.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-gold/30 text-xs text-white/80"
                >
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  {formatSeatLabel(seat)}
                  <span className="text-white/30">·</span>
                  <span className="text-gold/60">{ZONE_LABELS[seat.zone]}</span>
                  <button
                    type="button"
                    onClick={() => handleSeatClick(seat.id)}
                    className="ml-1 text-white/30 hover:text-gold transition-colors"
                    aria-label={`Remove ${formatSeatLabel(seat)}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-red-400 text-xs mt-2">{error}</p>}

      <p className="font-body text-[10px] text-white/25 mt-3 text-center tracking-wide">
        {occupied} occupied · {available} available · 3D interactive floor plan
      </p>
    </div>
  )
}
