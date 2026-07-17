/**
 * One shared document-level pointermove listener feeding every GlowCard instance,
 * instead of each card attaching its own (see brief §2 mod #2 — with a full carousel
 * of cards per world, per-card listeners pile up alongside GSAP/Lenis's own handlers).
 */
interface CardEntry {
  el: HTMLElement
}

const registry = new Set<CardEntry>()
let listening = false

function handlePointerMove(e: PointerEvent) {
  registry.forEach(({ el }) => {
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height
    el.style.setProperty('--spotlight-x', `${x}px`)
    el.style.setProperty('--spotlight-y', `${y}px`)
    if (inside) el.style.setProperty('--spotlight-opacity', '1')
    else el.style.setProperty('--spotlight-opacity', '0')
  })
}

function ensureListening() {
  if (listening) return
  document.addEventListener('pointermove', handlePointerMove, { passive: true })
  listening = true
}

function stopListeningIfIdle() {
  if (registry.size === 0 && listening) {
    document.removeEventListener('pointermove', handlePointerMove)
    listening = false
  }
}

export function registerGlowCard(el: HTMLElement): () => void {
  const entry: CardEntry = { el }
  registry.add(entry)
  ensureListening()
  return () => {
    registry.delete(entry)
    stopListeningIfIdle()
  }
}
