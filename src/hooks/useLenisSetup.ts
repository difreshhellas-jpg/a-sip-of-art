import { useEffect } from 'react'
import { getLenis } from '../lib/lenisSetup'

/** Initializes the app-wide Lenis singleton once. Safe to call from multiple components. */
export function useLenisSetup() {
  useEffect(() => {
    getLenis()
  }, [])
}
