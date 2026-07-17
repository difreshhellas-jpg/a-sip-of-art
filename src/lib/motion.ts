export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false
  const cores = navigator.hardwareConcurrency ?? 8
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  return cores <= 4 || isMobile
}

export function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(
      canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    )
  } catch {
    return false
  }
}

/** Whether the opening sequence should use the lightweight WebGL liquid-distortion path. */
export function shouldUseWebGLPath(): boolean {
  return !prefersReducedMotion() && !isLowPowerDevice() && supportsWebGL()
}
