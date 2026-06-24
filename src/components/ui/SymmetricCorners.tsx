interface SymmetricCornersProps {
  inset?: number
  arm?: number
}

export default function SymmetricCorners({ inset = 5, arm = 8 }: SymmetricCornersProps) {
  const i = inset
  const a = arm

  const corners = [
  `M${i},${i} L${i + a},${i} M${i},${i} L${i},${i + a}`,
  `M${100 - i},${i} L${100 - i - a},${i} M${100 - i},${i} L${100 - i},${i + a}`,
  `M${i},${100 - i} L${i + a},${100 - i} M${i},${100 - i} L${i},${100 - i - a}`,
  `M${100 - i},${100 - i} L${100 - i - a},${100 - i} M${100 - i},${100 - i} L${100 - i},${100 - i - a}`,
  ]

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {corners.map((d, idx) => (
        <path
          key={idx}
          d={d}
          stroke="#C9A84C"
          strokeWidth="0.4"
          opacity="0.4"
          fill="none"
          vectorEffect="non-scaling-stroke"
          className="stroke-draw"
          style={{ animationDelay: `${idx * 0.15}s` }}
        />
      ))}
    </svg>
  )
}
