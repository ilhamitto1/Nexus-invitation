export type SeatZone = 'vip' | 'premium' | 'standard'
export type SeatStatus = 'available' | 'occupied' | 'selected'

export interface Seat {
  id: string
  tableId: string
  tableLabel: string
  seatNumber: number
  zone: SeatZone
  x: number
  y: number
  status: SeatStatus
}

export interface Table {
  id: string
  label: string
  zone: SeatZone
  cx: number
  cy: number
}

const SEATS_PER_TABLE = 8

function seatOffset(index: number, radius: number): { dx: number; dy: number } {
  const angle = (index / SEATS_PER_TABLE) * Math.PI * 2 - Math.PI / 2
  return { dx: Math.cos(angle) * radius, dy: Math.sin(angle) * radius }
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

export function generateBallroomLayout(occupiedCount = 347): { tables: Table[]; seats: Seat[] } {
  const tables: Table[] = []
  let tableNum = 1

  const addTable = (cx: number, cy: number, zone: SeatZone) => {
    const label = `T${tableNum}`
    tables.push({ id: label, label, zone, cx, cy })
    tableNum++
  }

  // VIP — front row facing stage
  const vipXs = [160, 280, 400, 520, 640]
  vipXs.forEach((x) => addTable(x, 155, 'vip'))

  // VIP — second row
  const vip2Xs = [220, 340, 460, 580]
  vip2Xs.forEach((x) => addTable(x, 230, 'vip'))

  // Premium — window sides (left & right)
  for (let row = 0; row < 5; row++) {
    addTable(75, 130 + row * 75, 'premium')
    addTable(725, 130 + row * 75, 'premium')
  }

  // Standard — main floor grid
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      addTable(160 + col * 96, 310 + row * 72, 'standard')
    }
  }

  const seats: Seat[] = []
  const seatRadius = 22

  tables.forEach((table) => {
    for (let i = 0; i < SEATS_PER_TABLE; i++) {
      const { dx, dy } = seatOffset(i, seatRadius)
      seats.push({
        id: `${table.id}-S${i + 1}`,
        tableId: table.id,
        tableLabel: table.label,
        seatNumber: i + 1,
        zone: table.zone,
        x: table.cx + dx,
        y: table.cy + dy,
        status: 'available',
      })
    }
  })

  // Deterministically mark occupied seats
  const indices = seats.map((_, i) => i)
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom(i * 17 + 42) * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }

  indices.slice(0, Math.min(occupiedCount, seats.length)).forEach((idx) => {
    seats[idx].status = 'occupied'
  })

  return { tables, seats }
}

export const ZONE_LABELS: Record<SeatZone, string> = {
  vip: 'VIP — Front Row',
  premium: 'Premium — Window View',
  standard: 'Standard',
}

export const ZONE_COLORS: Record<SeatZone, string> = {
  vip: '#C9A84C',
  premium: '#7C9EB8',
  standard: '#6B7280',
}

export function getTableForSeat(seatId: string, seats: Seat[]): string {
  return seats.find((s) => s.id === seatId)?.tableLabel ?? ''
}

export function formatSeatLabel(seat: Seat): string {
  return `${seat.tableLabel} · Seat ${seat.seatNumber}`
}

/** Map 2D layout coords → Three.js world position */
export function toWorld3D(x: number, y: number): [number, number, number] {
  return [(x - 400) * 0.055, 0, (y - 270) * 0.058]
}

export function seatWorldAngle(seatNumber: number): number {
  return ((seatNumber - 1) / SEATS_PER_TABLE) * Math.PI * 2 - Math.PI / 2
}
