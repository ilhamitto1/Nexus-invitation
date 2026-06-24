import { useState, useEffect } from 'react'

interface CountdownTime {
  days: number
  hours: number
  minutes: number
  seconds: number
}

const EVENT_DATE = new Date('2025-12-12T19:00:00+04:00')

export function useCountdown(): CountdownTime {
  const [time, setTime] = useState<CountdownTime>(calculateTime())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(calculateTime())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return time
}

function calculateTime(): CountdownTime {
  const now = new Date()
  const diff = EVENT_DATE.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}
