interface GoldFrameProps {
  children: React.ReactNode
  className?: string
}

export default function GoldFrame({ children, className = '' }: GoldFrameProps) {
  return (
    <div className={`gold-frame ${className}`}>
      <span className="gold-frame-corner gold-frame-tl" aria-hidden="true" />
      <span className="gold-frame-corner gold-frame-tr" aria-hidden="true" />
      <span className="gold-frame-corner gold-frame-bl" aria-hidden="true" />
      <span className="gold-frame-corner gold-frame-br" aria-hidden="true" />
      {children}
    </div>
  )
}
