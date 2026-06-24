import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import {
  generateBallroomLayout,
  toWorld3D,
  seatWorldAngle,
  ZONE_COLORS,
  type Seat,
  type Table,
} from '../../lib/ballroomLayout'

interface BallroomScene3DProps {
  selectedSeats: string[]
  onSeatClick: (seatId: string) => void
  onHover: (seatId: string | null) => void
}

function getSeatColor(seat: Seat, selected: boolean): string {
  if (seat.status === 'occupied') return '#1e1e2e'
  if (selected) return '#E8C96B'
  if (seat.zone === 'vip') return '#C9A84C'
  if (seat.zone === 'premium') return '#7C9EB8'
  return '#5a6270'
}

function Chair({
  seat,
  tableX,
  tableZ,
  selected,
  onClick,
  onHover,
}: {
  seat: Seat
  tableX: number
  tableZ: number
  selected: boolean
  onClick: () => void
  onHover: (hover: boolean) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const occupied = seat.status === 'occupied'
  const [hovered, setHovered] = useState(false)

  const angle = seatWorldAngle(seat.seatNumber)
  const cx = tableX + Math.cos(angle) * 0.72
  const cz = tableZ + Math.sin(angle) * 0.72

  useFrame((state) => {
    if (!groupRef.current) return
    if (selected) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.04 + 0.05
    } else if (hovered && !occupied) {
      groupRef.current.position.y = 0.08
    } else {
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, 0.1)
    }
  })

  const color = getSeatColor(seat, selected)
  const emissive = selected ? '#C9A84C' : hovered && !occupied ? '#8B6914' : '#000000'
  const emissiveIntensity = selected ? 0.6 : hovered ? 0.25 : 0

  return (
    <group ref={groupRef} position={[cx, 0, cz]} rotation={[0, -angle + Math.PI, 0]}>
      <mesh
        position={[0, 0.22, 0]}
        onClick={(e) => {
          e.stopPropagation()
          if (!occupied) onClick()
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          if (!occupied) {
            setHovered(true)
            onHover(true)
            document.body.style.cursor = 'pointer'
          }
        }}
        onPointerOut={() => {
          setHovered(false)
          onHover(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <boxGeometry args={[0.38, 0.12, 0.38]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
          metalness={selected ? 0.4 : 0.1}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[0, 0.42, -0.14]}>
        <boxGeometry args={[0.38, 0.4, 0.08]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity * 0.7}
          metalness={0.1}
          roughness={0.7}
        />
      </mesh>
      {selected && (
        <pointLight position={[0, 0.5, 0]} intensity={0.8} color="#C9A84C" distance={1.5} />
      )}
    </group>
  )
}

function RoundTable({ table }: { table: Table }) {
  const [x, , z] = toWorld3D(table.cx, table.cy)
  const zoneColor = ZONE_COLORS[table.zone]

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.06, 32]} />
        <meshStandardMaterial
          color="#0f0f1a"
          metalness={0.3}
          roughness={0.4}
          emissive={zoneColor}
          emissiveIntensity={table.zone === 'vip' ? 0.08 : 0.03}
        />
      </mesh>
      <mesh position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.015, 8, 48]} />
        <meshStandardMaterial color={zoneColor} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.19, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 0.38, 16]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.5} roughness={0.5} />
      </mesh>
      <Text
        position={[0, 0.44, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.14}
        color={zoneColor}
        anchorX="center"
        anchorY="middle"
      >
        {table.label}
      </Text>
    </group>
  )
}

function Stage() {
  return (
    <group position={[0, 0, -7.5]}>
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[9, 0.5, 2.2]} />
        <meshStandardMaterial
          color="#0a0a14"
          metalness={0.4}
          roughness={0.3}
          emissive="#C9A84C"
          emissiveIntensity={0.12}
        />
      </mesh>
      <mesh position={[0, 0.52, 1.1]}>
        <boxGeometry args={[9, 0.04, 0.04]} />
        <meshStandardMaterial color="#C9A84C" emissive="#C9A84C" emissiveIntensity={1} />
      </mesh>
      <Text
        position={[0, 0.65, 0]}
        rotation={[-0.3, 0, 0]}
        fontSize={0.45}
        color="#C9A84C"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.15}
      >
        STAGE
      </Text>
      {[-4.2, 4.2].map((x) => (
        <mesh key={x} position={[x, 1.2, -0.3]} castShadow>
          <boxGeometry args={[0.8, 2.4, 0.1]} />
          <meshStandardMaterial color="#1a0a2e" emissive="#4a1a6a" emissiveIntensity={0.1} />
        </mesh>
      ))}
    </group>
  )
}

function BallroomFloor() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 18]} />
        <meshStandardMaterial color="#060a14" metalness={0.2} roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -5.8]}>
        <planeGeometry args={[3.5, 1.8]} />
        <meshStandardMaterial
          color="#0a0a1a"
          metalness={0.7}
          roughness={0.15}
          emissive="#C9A84C"
          emissiveIntensity={0.04}
        />
      </mesh>
      <Text position={[0, 0.02, -6.2]} rotation={[-Math.PI / 2, 0, 0]} fontSize={0.18} color="#C9A84C" anchorX="center" fillOpacity={0.3}>
        VIP SECTION
      </Text>
    </>
  )
}

function WindowWalls() {
  return (
    <>
      {[-10, 10].map((x) => (
        <group key={x} position={[x, 2.5, 0]}>
          <mesh>
            <planeGeometry args={[0.1, 5]} />
            <meshStandardMaterial
              color="#0a1628"
              emissive="#1e3a5f"
              emissiveIntensity={0.3}
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
          {Array.from({ length: 5 }).map((_, i) => (
            <mesh key={i} position={[0, -1.5 + i * 0.9, 0.06]}>
              <planeGeometry args={[0.02, 0.7]} />
              <meshStandardMaterial
                color="#1e3a5f"
                emissive="#4a90c2"
                emissiveIntensity={0.4}
                transparent
                opacity={0.7}
              />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

function AmbientParticles() {
  const ref = useRef<THREE.Points>(null)
  const count = 60
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = Math.random() * 6 + 1
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#C9A84C" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function BallroomScene3D({
  selectedSeats,
  onSeatClick,
  onHover,
}: BallroomScene3DProps) {
  const { tables, seats } = useMemo(() => generateBallroomLayout(), [])

  const tablePositions = useMemo(() => {
    const map = new Map<string, [number, number]>()
    tables.forEach((t) => {
      const [x, , z] = toWorld3D(t.cx, t.cy)
      map.set(t.id, [x, z])
    })
    return map
  }, [tables])

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[5, 12, 8]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        color="#fff8e8"
      />
      <pointLight position={[0, 6, -6]} intensity={0.6} color="#C9A84C" distance={20} />
      <pointLight position={[-8, 4, 0]} intensity={0.3} color="#4a90c2" distance={15} />
      <pointLight position={[8, 4, 0]} intensity={0.3} color="#4a90c2" distance={15} />
      <spotLight position={[0, 10, -5]} angle={0.5} penumbra={0.8} intensity={1.2} color="#C9A84C" castShadow />

      <Environment preset="night" />
      <ContactShadows position={[0, 0, 0]} opacity={0.4} scale={22} blur={2} far={10} />

      <BallroomFloor />
      <Stage />
      <WindowWalls />
      <AmbientParticles />

      {tables.map((table) => (
        <RoundTable key={table.id} table={table} />
      ))}

      {seats.map((seat) => {
        const pos = tablePositions.get(seat.tableId)
        if (!pos) return null
        return (
          <Chair
            key={seat.id}
            seat={seat}
            tableX={pos[0]}
            tableZ={pos[1]}
            selected={selectedSeats.includes(seat.id)}
            onClick={() => onSeatClick(seat.id)}
            onHover={(h) => onHover(h ? seat.id : null)}
          />
        )
      })}

      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={8}
        maxDistance={22}
        target={[0, 0, 0]}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  )
}
