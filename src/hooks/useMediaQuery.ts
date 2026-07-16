import { useEffect, useState } from 'react'

/**
 * Hook simples de media query para adaptar comportamento entre
 * telemóvel, tablet e desktop sem depender de bibliotecas externas.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query)
    const listener = (event: MediaQueryListEvent) => setMatches(event.matches)

    mediaQueryList.addEventListener('change', listener)
    setMatches(mediaQueryList.matches)

    return () => mediaQueryList.removeEventListener('change', listener)
  }, [query])

  return matches
}

export const useIsMobile = (): boolean => useMediaQuery('(max-width: 767px)')
export const useIsDesktop = (): boolean => useMediaQuery('(min-width: 1024px)')
