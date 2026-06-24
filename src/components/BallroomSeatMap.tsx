import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  generateBallroomLayout,
  ZONE_LABELS,
  ZONE_COLORS,
  formatSeatLabel,
  type Seat,
  type SeatZone,
  type Table,
} from '../lib/ballroomLayout'

interface BallroomSeatMapProps {
  guestCount: number
  selectedSeats: string[]
  onSelectionChange: (seatIds: string[]) => void
  error?: string
}

const VIEW_W = 800
const VIEW_H = 620

function SeatDot({
  seat,
  isSelected,
  onClick,
}: {
  seat: Seat
  isSelected: boolean
  onClick: () => void
}) {
  const occupied = seat.status === 'occupied'
  const selected = isSelected

  return (
    <g>
      {selected && (
        <circle cx={seat.x} cy={seat.y} r={9} fill="rgba(201,168,76,0.25)" className="animate-pulse" />
      )}
      <circle
        cx={seat.x}
        cy={seat.y}
        r={5.5}
        fill={
          occupied
            ? '#1a1a2e'
            : selected
              ? '#C9A84C'
              : seat.zone === 'vip'
                ? 'rgba(201,168,76,0.5)'
                : seat.zone === 'premium'
                  ? 'rgba(124,158,184,0.5)'
                  : 'rgba(107,114,128,0.45)'
        }
        stroke={
          occupied
            ? '#374151'
            : selected
              ? '#E8C96B'
              : 'rgba(255,255,255,0.25)'
        }
        strokeWidth={selected ? 1.5 : 0.75}
        className={occupied ? 'cursor-not-allowed' : 'cursor-pointer transition-all duration-200 hover:stroke-gold'}
        onClick={(e) => {
          e.stopPropagation()
          if (!occupied) onClick()
        }}
        role="button"
        aria-label={`${formatSeatLabel(seat)} ${occupied ? 'occupied' : selected ? 'selected' : 'available'}`}
        aria-pressed={selected}
        tabIndex={occupied ? -1 : 0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !occupied) {
            e.preventDefault()
            onClick()
          }
        }}
      />
    </g>
  )
}

function TableGroup({ table }: { table: Table }) {
  const zoneColor = ZONE_COLORS[table.zone]
  return (
    <g>
      <circle
        cx={table.cx}
        cy={table.cy}
        r={14}
        fill="rgba(15,15,26,0.9)"
        stroke={zoneColor}
        strokeWidth={0.75}
        opacity={0.85}
      />
      <text
        x={table.cx}
        y={table.cy + 3.5}
        textAnchor="middle"
        fill={zoneColor}
        fontSize="7"
        fontFamily="Inter, sans-serif"
        letterSpacing="0.05em"
      >
        {table.label}
      </text>
    </g>
  )
}

export default function BallroomSeatMap({
  guestCount,
  selectedSeats,
  onSelectionChange,
  error,
}: BallroomSeatMapProps) {
  const { tables, seats: initialSeats } = useMemo(() => generateBallroomLayout(), [])
  const [hoveredZone, setHoveredZone] = useState<SeatZone | null>(null)

  const seats = useMemo(
    () =>
      initialSeats.map((s) => ({
        ...s,
        status: selectedSeats.includes(s.id)
          ? ('selected' as const)
          : s.status === 'occupied'
            ? ('occupied' as const)
            : ('available' as const),
      })),
    [initialSeats, selectedSeats]
  )

  const handleSeatClick = useCallback(
    (seatId: string) => {
      const seat = initialSeats.find((s) => s.id === seatId)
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
    [guestCount, selectedSeats, onSelectionChange, initialSeats]
  )

  const selectedDetails = selectedSeats
    .map((id) => initialSeats.find((s) => s.id === id))
    .filter(Boolean) as Seat[]

  const available = seats.filter((s) => s.status === 'available' || s.status === 'selected').length
  const occupied = seats.filter((s) => s.status === 'occupied').length

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <p className="font-body text-xs tracking-[0.25em] text-white/50 uppercase">
            Grand Ballroom · Floor 47
          </p>
          <p className="font-display text-lg text-gold mt-1">Select Your Seat</p>
        </div>
        <p className="font-body text-xs text-white/40">
          Choose <span className="text-gold">{guestCount}</span> seat{guestCount > 1 ? 's' : ''} ·{' '}
          <span className="text-white/60">{selectedSeats.length}/{guestCount}</span> selected
        </p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4 text-[10px] sm:text-xs tracking-wider">
        {(['vip', 'premium', 'standard'] as SeatZone[]).map((zone) => (
          <button
            key={zone}
            type="button"
            onClick={() => setHoveredZone(hoveredZone === zone ? null : zone)}
            className={`flex items-center gap-2 transition-opacity ${
              hoveredZone && hoveredZone !== zone ? 'opacity-30' : 'opacity-100'
            }`}
          >
            <span className="w-3 h-3 rounded-full border" style={{ borderColor: ZONE_COLORS[zone], backgroundColor: `${ZONE_COLORS[zone]}33` }} />
            <span className="text-white/50">{ZONE_LABELS[zone]}</span>
          </button>
        ))}
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gold border border-gold-light" />
          <span className="text-white/50">Selected</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#1a1a2e] border border-gray-600" />
          <span className="text-white/50">Occupied</span>
        </span>
      </div>

      {/* Floor plan */}
      <div className="relative rounded-sm border border-gold/15 bg-[#080c18] overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />

        <div className="overflow-x-auto hide-scrollbar">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="w-full min-w-[320px] max-h-[70vh] sm:max-h-none"
            style={{ minHeight: '280px' }}
            role="img"
            aria-label="Grand Ballroom seating chart"
          >
            {/* Room outline */}
            <rect x="20" y="20" width="760" height="580" fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth="1" rx="4" />

            {/* Window indicators — premium sides */}
            <text x="18" y="310" fill="rgba(124,158,184,0.35)" fontSize="8" transform="rotate(-90 18 310)" letterSpacing="0.2em" fontFamily="Inter">
              CASPIAN VIEW
            </text>
            <text x="782" y="310" fill="rgba(124,158,184,0.35)" fontSize="8" transform="rotate(90 782 310)" letterSpacing="0.2em" fontFamily="Inter">
              CITY VIEW
            </text>

            {/* Stage */}
            <defs>
              <linearGradient id="stageGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(201,168,76,0.35)" />
                <stop offset="100%" stopColor="rgba(201,168,76,0.08)" />
              </linearGradient>
            </defs>
            <rect x="220" y="38" width="360" height="52" rx="3" fill="url(#stageGrad)" stroke="rgba(201,168,76,0.4)" strokeWidth="1" />
            <text x="400" y="70" textAnchor="middle" fill="rgba(201,168,76,0.7)" fontSize="11" letterSpacing="0.35em" fontFamily="Cormorant Garamond, serif">
              STAGE
            </text>

            {/* Dance floor */}
            <rect x="300" y="100" width="200" height="36" rx="2" fill="rgba(201,168,76,0.04)" stroke="rgba(201,168,76,0.15)" strokeWidth="0.5" strokeDasharray="4 3" />
            <text x="400" y="122" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="7" letterSpacing="0.2em" fontFamily="Inter">
              DANCE FLOOR
            </text>

            {/* Zone labels */}
            <text x="400" y="148" textAnchor="middle" fill="rgba(201,168,76,0.3)" fontSize="7" letterSpacing="0.25em" fontFamily="Inter">VIP SECTION</text>
            <text x="400" y="295" textAnchor="middle" fill="rgba(255,255,255,0.15)" fontSize="7" letterSpacing="0.25em" fontFamily="Inter">MAIN FLOOR</text>

            {/* Tables */}
            {tables.map((table) => (
              <g
                key={table.id}
                opacity={hoveredZone && hoveredZone !== table.zone ? 0.25 : 1}
                className="transition-opacity duration-300"
              >
                <TableGroup table={table} />
              </g>
            ))}

            {/* Seats */}
            {seats.map((seat) => (
              <g
                key={seat.id}
                opacity={hoveredZone && hoveredZone !== seat.zone ? 0.2 : 1}
                className="transition-opacity duration-300"
              >
                <SeatDot
                  seat={seat}
                  isSelected={selectedSeats.includes(seat.id)}
                  onClick={() => handleSeatClick(seat.id)}
                />
              </g>
            ))}

            {/* Entry */}
            <rect x="370" y="595" width="60" height="4" fill="rgba(201,168,76,0.3)" />
            <text x="400" y="592" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="6" letterSpacing="0.15em" fontFamily="Inter">ENTRANCE</text>
          </svg>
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
              {selectedDetails.map((seat) => (
                <span
                  key={seat.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-gold/30 text-xs text-white/80"
                >
                  <span className="w-2 h-2 rounded-full bg-gold" />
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
        {occupied} seats occupied · {available} available · Tap a seat to select
      </p>
    </div>
  )
}
