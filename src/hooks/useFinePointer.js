import { useEffect, useState } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function getMatches() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(FINE_POINTER_QUERY).matches
}

export function useFinePointer() {
  const [isFinePointer, setIsFinePointer] = useState(getMatches)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mediaQuery = window.matchMedia(FINE_POINTER_QUERY)
    const onChange = (event) => {
      setIsFinePointer(event.matches)
    }

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', onChange)
      return () => mediaQuery.removeEventListener('change', onChange)
    }

    mediaQuery.addListener(onChange)
    return () => mediaQuery.removeListener(onChange)
  }, [])

  return isFinePointer
}
