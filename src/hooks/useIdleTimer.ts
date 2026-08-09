import { useEffect, useRef } from 'react'

const ACTIVITY_EVENTS = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart', 'wheel'] as const

interface UseIdleTimerOptions {
  /** Tempo de inatividade (ms) até disparar onIdle. */
  timeoutMs: number
  onIdle: () => void
  enabled?: boolean
}

/**
 * Deteta inatividade do utilizador (sem rato, teclado, scroll ou toque) e
 * dispara `onIdle` decorrido `timeoutMs` sem qualquer interação.
 */
export function useIdleTimer({ timeoutMs, onIdle, enabled = true }: UseIdleTimerOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onIdleRef = useRef(onIdle)
  onIdleRef.current = onIdle

  useEffect(() => {
    if (!enabled || timeoutMs <= 0) return undefined

    const resetTimer = () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => onIdleRef.current(), timeoutMs)
    }

    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, resetTimer, { passive: true }))
    resetTimer()

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, resetTimer))
    }
  }, [timeoutMs, enabled])
}
