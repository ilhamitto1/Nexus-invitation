import { useState, useEffect, useRef } from 'react'

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export function useCounter(
  target: number,
  isInView: boolean,
  duration = 2000,
  delay = 0
): number {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isInView || hasAnimated.current) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      setCount(target)
      hasAnimated.current = true
      return
    }

    let startTime: number | null = null
    let animationFrame: number

    const timeout = setTimeout(() => {
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const elapsed = timestamp - startTime
        const progress = Math.min(elapsed / duration, 1)
        setCount(Math.floor(easeOut(progress) * target))

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate)
        } else {
          setCount(target)
          hasAnimated.current = true
        }
      }
      animationFrame = requestAnimationFrame(animate)
    }, delay)

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(animationFrame)
    }
  }, [isInView, target, duration, delay])

  return count
}
