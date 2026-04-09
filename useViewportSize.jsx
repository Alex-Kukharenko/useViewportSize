import { useEffect, useCallback, useState } from 'react'

export function useWindowEvent(type, listener, options) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener(type, listener, options)
      return () => window.removeEventListener(type, listener, options)
    }
  }, [type, listener])
}

function getViewportSize() {
  return {
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  }
}

export function useViewportSize() {
  const [size, setSize] = useState(getViewportSize)

  const handleResize = useCallback(() => {
    setSize(getViewportSize())
  }, [])

  useWindowEvent('resize', handleResize)

  return size
}
