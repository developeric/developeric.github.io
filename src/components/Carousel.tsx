import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu'
import { useT } from '../prefs'
import { Lupa } from './Lupa'

type Texto = { es: string; en: string }
type Captura = { src: string; titulo: Texto; celular?: boolean }

const grupos: { sistema: string; detalle: Texto; capturas: Captura[] }[] = [
  {
    sistema: 'Kiosco System',
    detalle: { es: 'Punto de venta', en: 'Point of sale' },
    capturas: [
      { src: 'kiosco-pc', titulo: { es: 'Resumen de ventas', en: 'Sales overview' } },
      { src: 'kiosco-ventas', titulo: { es: 'Historial de ventas', en: 'Sales history' } },
      { src: 'kiosco-productos', titulo: { es: 'Más vendidos y stock', en: 'Best sellers and stock' } },
      { src: 'kiosco-oscuro', titulo: { es: 'Modo oscuro', en: 'Dark mode' } },
      { src: 'kiosco-celular', titulo: { es: 'Vista en el celular', en: 'Phone view' }, celular: true },
    ],
  },
  {
    sistema: 'CAPyMEF',
    detalle: { es: 'Gestión de socios', en: 'Membership platform' },
    capturas: [
      { src: 'capymef', titulo: { es: 'Panel de administración', en: 'Admin dashboard' } },
      { src: 'capymef-socio', titulo: { es: 'Panel del socio', en: 'Member area' } },
      { src: 'capymef-pago', titulo: { es: 'Pago de cuota online', en: 'Online fee payment' } },
    ],
  },
  {
    sistema: 'La Nueva Recova',
    detalle: { es: 'Pedidos de viandas', en: 'Meal ordering' },
    capturas: [
      { src: 'viandas', titulo: { es: 'Pantalla de ingreso', en: 'Sign-in screen' }, celular: true },
      { src: 'viandas-cliente', titulo: { es: 'Menú de la semana', en: 'Weekly menu' }, celular: true },
      { src: 'viandas-equipo', titulo: { es: 'Ingreso del equipo', en: 'Team sign-in' }, celular: true },
    ],
  },
]

// Todas seguidas, para pasar de una a otra dentro del visor
const capturas = grupos.flatMap((g) => g.capturas.map((c) => ({ ...c, sistema: g.sistema })))

const ruta = (c: { src: string }) => `/img/${c.src}.jpg`

/** Visor con zoom. <dialog> ya trae el foco encerrado y el cierre con Escape. */
function Visor({ indice, cambiar }: { indice: number; cambiar: (i: number | null) => void }) {
  const t = useT()
  const ref = useRef<HTMLDialogElement>(null)
  const cerrar = useRef<HTMLButtonElement>(null)
  const c = capturas[indice]
  const mover = (paso: number) => cambiar((indice + paso + capturas.length) % capturas.length)

  useEffect(() => {
    ref.current?.showModal()
    cerrar.current?.focus() // si no, el foco cae en la lupa y las flechas la moverían
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [])

  const boton = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-xl text-white hover:bg-white/25'

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-label={`${c.sistema}: ${t(c.titulo)}`}
      onClose={() => cambiar(null)}
      onKeyDown={(e) => {
        if (e.defaultPrevented) return // las flechas ya las usó la lupa
        if (e.key === 'ArrowRight') mover(1)
        if (e.key === 'ArrowLeft') mover(-1)
      }}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="visor m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 backdrop:bg-black/90"
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-4">
        <div className="zoom pointer-events-auto">
          <Lupa src={ruta(c)} alt={`${c.sistema}: ${t(c.titulo)}`} altoMax="72dvh" />
        </div>
        <div className="pointer-events-auto flex items-center gap-4">
          <button type="button" onClick={() => mover(-1)} className={boton} aria-label={t({ es: 'Anterior', en: 'Previous' })}><LuChevronLeft /></button>
          <p className="min-w-0 text-center text-sm text-white">
            <b className="block">{c.sistema}</b>
            {t(c.titulo)}
          </p>
          <button type="button" onClick={() => mover(1)} className={boton} aria-label={t({ es: 'Siguiente', en: 'Next' })}><LuChevronRight /></button>
        </div>
      </div>
      <button ref={cerrar} type="button" onClick={() => ref.current?.close()} className={`${boton} absolute top-4 right-4`} aria-label={t({ es: 'Cerrar', en: 'Close' })}><LuX /></button>
    </dialog>
  )
}

/** Cinta de capturas que pasa en horizontal; al tocar una se amplía. */
export function Carousel() {
  const t = useT()
  const [abierta, setAbierta] = useState<number | null>(null)
  const cinta = useRef<HTMLDivElement>(null)
  const encima = useRef(false) // cursor, dedo o foco sobre el carrusel
  const esperarHasta = useRef(0)
  const quieto = useReducedMotion()

  // Ancho de una copia: al recorrerla entera se salta a la otra sin que se note
  const vuelta = () => (cinta.current?.firstElementChild?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0

  // Avance automático sobre un scroll nativo, así también se puede mover a mano
  useEffect(() => {
    const el = cinta.current
    if (!el || quieto || abierta !== null) return
    let cuadro = 0
    let antes = performance.now()
    let posicion = el.scrollLeft
    const avanzar = (ahora: number) => {
      const paso = (Math.min(ahora - antes, 50) / 1000) * 35 // píxeles por segundo
      antes = ahora
      if (encima.current || ahora < esperarHasta.current) posicion = el.scrollLeft
      else {
        if (Math.abs(el.scrollLeft - posicion) > 2) posicion = el.scrollLeft
        posicion += paso
        const total = vuelta()
        if (total && posicion >= total) posicion -= total
        el.scrollLeft = posicion
      }
      cuadro = requestAnimationFrame(avanzar)
    }
    cuadro = requestAnimationFrame(avanzar)
    return () => cancelAnimationFrame(cuadro)
  }, [quieto, abierta])

  function mover(sentido: 1 | -1) {
    const el = cinta.current
    if (!el) return
    const salto = Math.min(el.clientWidth * 0.8, 560)
    const total = vuelta()
    if (!quieto && total) {
      if (sentido < 0 && el.scrollLeft < salto) el.scrollLeft += total
      if (sentido > 0 && el.scrollLeft >= total) el.scrollLeft -= total
    }
    esperarHasta.current = performance.now() + 2500
    el.scrollBy({ left: sentido * salto, behavior: quieto ? 'auto' : 'smooth' })
  }

  const flecha = 'border-line bg-card hover:border-accent grid size-11 cursor-pointer place-items-center rounded-full border text-lg'

  return (
    <section aria-label={t({ es: 'Capturas de mis sistemas', en: 'Screenshots of my systems' })} className="overflow-clip py-10">
      <div
        ref={cinta}
        className="cinta overflow-x-auto overscroll-x-contain"
        onPointerEnter={() => (encima.current = true)}
        onPointerLeave={() => (encima.current = false)}
        onPointerCancel={() => (esperarHasta.current = performance.now() + 2500)}
        onFocus={() => (encima.current = true)}
        onBlur={() => (encima.current = false)}
      >
      <div className="pista flex w-max">
        {/* Dos copias seguidas para que la vuelta no se note */}
        {[0, 1].map((copia) => (
          <div key={copia} aria-hidden={copia === 1} className={`flex gap-10 pr-10 ${copia ? 'copia' : ''}`}>
            {grupos.map((g) => (
              <div key={g.sistema} role="group" aria-label={g.sistema}>
                {/* El título abarca todas las capturas del proyecto */}
                <div className="mb-3 flex items-center gap-3">
                  <span className="bg-fg text-bg rounded-full px-3 py-1 text-sm font-semibold whitespace-nowrap">{g.sistema}</span>
                  <span className="bg-amber h-0.5 flex-1" />
                  <span className="text-muted text-xs font-medium whitespace-nowrap">{t(g.detalle)}</span>
                </div>
                <ul className="flex gap-3">
                  {g.capturas.map((c) => (
                    <li key={c.src}>
                      <button
                        type="button"
                        tabIndex={copia ? -1 : 0}
                        onClick={() => setAbierta(capturas.findIndex((x) => x.src === c.src))}
                        className={`group border-line bg-alt relative block h-32 cursor-zoom-in overflow-clip rounded-2xl border md:h-40 ${c.celular ? 'w-20 md:w-24' : 'w-52 md:w-64'}`}
                      >
                        <img src={ruta(c)} alt={`${g.sistema}: ${t(c.titulo)}`} className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-110" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
      </div>
      <div className="mt-5 flex justify-center gap-3">
        <button type="button" onClick={() => mover(-1)} className={flecha} aria-label={t({ es: 'Capturas anteriores', en: 'Previous screenshots' })}><LuChevronLeft /></button>
        <button type="button" onClick={() => mover(1)} className={flecha} aria-label={t({ es: 'Capturas siguientes', en: 'Next screenshots' })}><LuChevronRight /></button>
      </div>
      {abierta !== null && <Visor indice={abierta} cambiar={setAbierta} />}
    </section>
  )
}
