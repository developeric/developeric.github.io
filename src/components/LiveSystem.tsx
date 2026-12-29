import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { IconType } from 'react-icons'
import { LuBuilding2, LuScissors, LuStore, LuUtensils } from 'react-icons/lu'
import { useT } from '../prefs'

type T = { es: string; en: string }
type Rubro = {
  icono: IconType
  color: string
  tinta: string // texto que se lee sobre ese color
  claro?: { barra: string } // panel blanco con detalles del color
  mejorDia: number // ganancia del mejor día (la columna más alta)
  nombre: T
  metrica: T
  valor: number
  dinero?: boolean
  barras: number[]
  avisos: { titulo: T; detalle: T }[]
}

// Datos de ejemplo: cada rubro muestra cómo se vería su sistema.
const rubros: Rubro[] = [
  {
    icono: LuStore,
    color: '#ffc21a',
    tinta: '#1c1400',
    mejorDia: 184500,
    nombre: { es: 'Kiosco', en: 'Kiosk' },
    metrica: { es: 'Vendido hoy', en: 'Sales today' },
    valor: 241800,
    dinero: true,
    barras: [45, 52, 70, 100, 58, 66, 40],
    avisos: [
      { titulo: { es: 'Venta registrada', en: 'Sale recorded' }, detalle: { es: '$ 4.500 · efectivo', en: '$ 4,500 · cash' } },
      { titulo: { es: 'Stock bajo', en: 'Low stock' }, detalle: { es: 'Hielo: quedan 2', en: 'Ice: 2 left' } },
    ],
  },
  {
    icono: LuUtensils,
    color: '#137a47',
    tinta: '#ffffff',
    claro: { barra: '#cbe8d8' },
    mejorDia: 412000,
    nombre: { es: 'Viandas', en: 'Meals' },
    metrica: { es: 'Platos para hoy', en: 'Dishes today' },
    valor: 86,
    barras: [80, 92, 74, 100, 88, 35, 20],
    avisos: [
      { titulo: { es: 'Pedido nuevo en cocina', en: 'New kitchen order' }, detalle: { es: '2 milanesas con puré', en: '2 schnitzels with mash' } },
      { titulo: { es: 'Repartidor en camino', en: 'Courier on the way' }, detalle: { es: 'Llega en 8 min', en: 'Arrives in 8 min' } },
    ],
  },
  {
    icono: LuScissors,
    color: '#111111',
    tinta: '#ffffff',
    claro: { barra: '#dcdcdc' },
    mejorDia: 96000,
    nombre: { es: 'Barbería', en: 'Barber' },
    metrica: { es: 'Turnos de hoy', en: 'Bookings today' },
    valor: 18,
    barras: [30, 48, 55, 62, 90, 100, 25],
    avisos: [
      { titulo: { es: 'Turno reservado', en: 'Slot booked' }, detalle: { es: '17:30 · corte y barba', en: '5:30 pm · cut and beard' } },
      { titulo: { es: 'Recordatorio enviado', en: 'Reminder sent' }, detalle: { es: 'Turno de las 18:00', en: '6:00 pm appointment' } },
    ],
  },
  {
    icono: LuBuilding2,
    color: '#0f5e5a',
    tinta: '#ffffff',
    mejorDia: 320000,
    nombre: { es: 'Empresas', en: 'Companies' },
    metrica: { es: 'Cuotas cobradas', en: 'Fees collected' },
    valor: 1250000,
    dinero: true,
    barras: [35, 50, 48, 67, 75, 88, 100],
    avisos: [
      { titulo: { es: 'Cuota pagada', en: 'Fee paid' }, detalle: { es: 'Mercado Pago · aprobado', en: 'Mercado Pago · approved' } },
      { titulo: { es: 'Nueva inscripción', en: 'New sign-up' }, detalle: { es: 'Capacitación del viernes', en: 'Friday workshop' } },
    ],
  },
]

const SEGUNDOS = 4.5

/** Colores del panel según el rubro. */
function tema({ color, tinta, claro }: Rubro) {
  if (claro) {
    return { '--fg': color, '--muted': '#55605a', '--line': claro.barra, '--accent': color, backgroundColor: '#ffffff', color, border: '1px solid rgb(0 0 0 / 0.08)' } as CSSProperties
  }
  const oscura = tinta !== '#ffffff'
  return {
    '--fg': tinta,
    '--muted': oscura ? '#4a3800' : 'rgb(255 255 255 / 0.85)',
    '--line': oscura ? 'rgb(0 0 0 / 0.16)' : 'rgb(255 255 255 / 0.28)',
    '--accent': oscura ? tinta : '#ffd34d',
    backgroundColor: color,
    color: tinta,
  } as CSSProperties
}

const formatear = (n: number, dinero?: boolean) => (dinero ? '$\u00a0' : '') + Math.round(n).toLocaleString('es-AR')

const dias = [
  { es: 'Lun', en: 'Mon' }, { es: 'Mar', en: 'Tue' }, { es: 'Mié', en: 'Wed' }, { es: 'Jue', en: 'Thu' },
  { es: 'Vie', en: 'Fri' }, { es: 'Sáb', en: 'Sat' }, { es: 'Dom', en: 'Sun' },
]

/** Columnas de la semana con un cartel "imantado" al cursor. */
function Grafico({ rubro }: { rubro: Rubro }) {
  const t = useT()
  const quieto = useReducedMotion()
  const [dia, setDia] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const resorte = { stiffness: 500, damping: 32, mass: 0.5 }
  const suaveX = useSpring(x, resorte)
  const suaveY = useSpring(y, resorte)
  const texto = (i: number) => `${t(dias[i])} ${formatear(Math.round((rubro.barras[i] * rubro.mejorDia) / 10000) * 100, true)}`

  useEffect(() => {
    if (dia === null) return
    const ocultar = () => setDia(null)
    window.addEventListener('scroll', ocultar, { passive: true })
    return () => window.removeEventListener('scroll', ocultar)
  }, [dia])

  // El cartel aparece directamente donde está el cursor y después lo sigue con un resorte.
  function mover(i: number, px: number, py: number) {
    const cx = Math.min(Math.max(px, 70), window.innerWidth - 70)
    x.set(cx)
    y.set(py)
    if (dia === null || quieto) {
      suaveX.jump(cx)
      suaveY.jump(py)
    }
    setDia(i)
  }

  return (
    <div className="mt-6 flex h-28 gap-2" onPointerLeave={(e) => e.pointerType === 'mouse' && setDia(null)}>
      {rubro.barras.map((alto, i) => (
        <button
          key={i}
          type="button"
          aria-label={texto(i)}
          className="flex h-full flex-1 cursor-pointer items-end"
          onPointerMove={(e) => mover(i, e.clientX, e.clientY)}
          onPointerDown={(e) => mover(i, e.clientX, e.clientY)}
          onFocus={(e) => {
            if (!e.currentTarget.matches(':focus-visible')) return
            const caja = e.currentTarget.getBoundingClientRect()
            mover(i, caja.left + caja.width / 2, caja.top)
          }}
          onBlur={() => setDia(null)}
        >
          <motion.span
            className={`w-full origin-bottom rounded-t-md transition-[filter] ${alto === 100 ? 'bg-accent' : 'bg-line'} ${dia === i ? 'brightness-90' : ''}`}
            style={{ height: `${alto}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
          />
        </button>
      ))}
      {/* Va en el body: dentro del panel animado, "fixed" no seguiría bien al cursor */}
      {dia !== null &&
        createPortal(
          <motion.div aria-hidden style={{ x: quieto ? x : suaveX, y: quieto ? y : suaveY }} className="pointer-events-none fixed top-0 left-0 z-50">
            <div className="-translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-full bg-[#0e0d0b] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white tabular-nums shadow-lg ring-1 ring-white/25">
              {texto(dia)}
            </div>
          </motion.div>,
          document.body,
        )}
    </div>
  )
}

function Contador({ valor, dinero }: { valor: number; dinero?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const quieto = useReducedMotion()
  useEffect(() => {
    if (quieto) return
    const control = animate(0, valor, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = formatear(n, dinero)
      },
    })
    return () => control.stop()
  }, [valor, dinero, quieto])
  return <span ref={ref}>{formatear(valor, dinero)}</span>
}

/** Un sistema de gestión "en vivo" que va cambiando de rubro. */
export function LiveSystem() {
  const t = useT()
  const [activo, setActivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const quieto = useReducedMotion()
  const r = rubros[activo]

  useEffect(() => {
    if (pausado || quieto || !visible) return
    const reloj = setTimeout(() => setActivo((i) => (i + 1) % rubros.length), SEGUNDOS * 1000)
    return () => clearTimeout(reloj)
  }, [activo, pausado, quieto, visible])

  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-md min-w-0"
      onPointerEnter={() => setPausado(true)}
      onPointerLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="mb-4 flex flex-wrap justify-center gap-1">
        {rubros.map((x, i) => (
          <button key={x.nombre.es} type="button" onClick={() => setActivo(i)} aria-pressed={i === activo} className="relative rounded-full px-3 py-2 text-xs font-semibold">
            {i === activo && <motion.span layoutId="rubro" className="absolute inset-0 rounded-full ring-1 ring-white/30" style={{ backgroundColor: x.color }} />}
            <span className={`relative flex items-center gap-1.5 ${i === activo ? '' : 'text-muted'}`} style={i === activo ? { color: x.tinta } : undefined}>
              <x.icono /> {t(x.nombre)}
            </span>
          </button>
        ))}
      </div>

      {/* Alto fijo: al cambiar de rubro no se mueve el resto de la página */}
      <div className="h-[25rem]">
        <AnimatePresence mode="wait">
          <motion.div key={activo} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
            <div style={tema(r)} className="rounded-3xl p-4 shadow-2xl sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted text-sm">{t(r.metrica)}</p>
                  <p className="font-display text-2xl font-semibold whitespace-nowrap tabular-nums min-[360px]:text-3xl sm:text-4xl">
                    <Contador valor={r.valor} dinero={r.dinero} />
                  </p>
                </div>
                <span className="border-line text-muted rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold uppercase">Demo</span>
              </div>
              <Grafico rubro={r} />
            </div>

            <ul className="mt-3 space-y-3">
              {r.avisos.map((a, i) => (
                <motion.li
                  key={a.titulo.es}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.7, type: 'spring', stiffness: 220, damping: 22 }}
                  className="border-line bg-card flex items-center gap-3 rounded-2xl border p-4 shadow-lg"
                >
                  <span style={{ backgroundColor: r.color, color: r.tinta }} className="grid size-10 shrink-0 place-items-center rounded-xl">
                    <r.icono />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t(a.titulo)}</span>
                    <span className="text-muted block text-xs">{t(a.detalle)}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
