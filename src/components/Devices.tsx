import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ui } from '../content'
import { useT } from '../prefs'

/** PC, notebook y celular que se acomodan a medida que se hace scroll. */
export function Devices() {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)
  const quieto = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const escala = useTransform(scrollYProgress, [0, 1], quieto ? [1, 1] : [0.86, 1])
  const subida = useTransform(scrollYProgress, [0, 1], quieto ? ['0%', '0%'] : ['18%', '0%'])

  return (
    <section className="bg-alt overflow-clip py-24 md:py-32">
      <div className="wrap text-center">
        <p className="eyebrow">{t(ui.devicesEye)}</p>
        <h2 className="title mx-auto max-w-2xl">{t(ui.devicesTitle)}</h2>
        <p className="text-muted mx-auto mt-4 max-w-xl text-lg">{t(ui.devicesText)}</p>

        <div ref={ref} className="relative mx-auto mt-14 aspect-[100/66] max-w-5xl">
          {/* PC */}
          <motion.figure style={{ scale: escala }} className="absolute top-0 left-[13%] w-[74%]">
            <div className="rounded-[1.4%] bg-[#1b1714] p-[1.2%] shadow-2xl ring-1 ring-white/10">
              <img src="/img/kiosco-pc.jpg" alt="PC" width={1440} height={810} loading="lazy" className="block w-full rounded-[0.6%]" />
            </div>
            <div className="mx-auto aspect-[5/2] w-[11%] bg-linear-to-b from-[#9c9089] to-[#c9beb6]" />
            <div className="mx-auto aspect-[30/1] w-[28%] rounded-t-md bg-[#b5aaa2]" />
          </motion.figure>
          {/* Notebook */}
          <motion.figure style={{ y: subida }} className="absolute bottom-0 left-0 w-[43%]">
            <div className="mx-[7%] rounded-t-[4%] bg-[#1b1714] p-[1.8%] shadow-2xl ring-1 ring-white/10">
              <img src="/img/kiosco-notebook.jpg" alt="Notebook" width={1180} height={738} loading="lazy" className="block w-full" />
            </div>
            <div className="aspect-[36/1] w-full rounded-b-xl bg-linear-to-b from-[#cfc5bd] to-[#8d827a]" />
          </motion.figure>
          {/* Celular */}
          <motion.figure style={{ y: subida }} className="absolute right-[3%] bottom-0 w-[17%]">
            <div className="rounded-[14%/6.5%] bg-[#1b1714] p-[4%] shadow-2xl ring-1 ring-white/15">
              <img src="/img/kiosco-celular.jpg" alt={t({ es: 'Celular', en: 'Phone' })} width={780} height={1688} loading="lazy" className="block w-full rounded-[11%/5%]" />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
