// Efectos inspirados en React Bits (reactbits.dev: Magnet y SpotlightCard),
// escritos en versión liviana para no afectar el rendimiento.
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, type PointerEvent, type ReactNode } from 'react'

/** Una onda donde se hace clic, y la luz que sigue al cursor en los elementos con la clase "foco". */
export function GlobalEffects() {
  const quieto = useReducedMotion()

  useEffect(() => {
    const onda = (e: globalThis.PointerEvent) => {
      // Dentro del visor no: quedaría por debajo del <dialog>.
      if (quieto || e.button !== 0 || (e.target as Element).closest('dialog')) return
      const anillo = document.createElement('span')
      anillo.className = 'onda'
      anillo.style.left = `${e.clientX}px`
      anillo.style.top = `${e.clientY}px`
      document.body.append(anillo)
      anillo
        .animate(
          [
            { transform: 'scale(0.15)', opacity: 1 },
            { transform: 'scale(0.7)', opacity: 0.85, offset: 0.5 },
            { transform: 'scale(1.15)', opacity: 0 },
          ],
          { duration: 700, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
        )
        .finished.finally(() => anillo.remove())
    }
    const foco = (e: globalThis.PointerEvent) => {
      const caja = (e.target as Element).closest<HTMLElement>('.foco')
      if (!caja) return
      const r = caja.getBoundingClientRect()
      caja.style.setProperty('--mx', `${e.clientX - r.left}px`)
      caja.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointerdown', onda)
    window.addEventListener('pointermove', foco, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', onda)
      window.removeEventListener('pointermove', foco)
    }
  }, [quieto])

  return null
}

/** El contenido se acerca un poco al cursor, como un imán. */
export function Magnet({ children }: { children: ReactNode }) {
  const quieto = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 15 })
  const sy = useSpring(y, { stiffness: 250, damping: 15 })

  function mover(e: PointerEvent<HTMLSpanElement>) {
    if (quieto || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25)
    y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  const soltar = () => {
    x.set(0)
    y.set(0)
  }

  return (
    // La zona sensible queda fija; lo que se mueve es el contenido.
    <span className="inline-block" onPointerMove={mover} onPointerLeave={soltar}>
      <motion.span className="inline-block" style={{ x: sx, y: sy }}>{children}</motion.span>
    </span>
  )
}
