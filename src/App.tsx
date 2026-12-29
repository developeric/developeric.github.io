import Lenis from 'lenis'
import Snap from 'lenis/snap'
import 'lenis/dist/lenis.css'
import { motion, MotionConfig, useScroll } from 'motion/react'
import { useEffect } from 'react'
import { LuDownload } from 'react-icons/lu'
import { Carousel } from './components/Carousel'
import { Devices } from './components/Devices'
import { GlobalEffects, Magnet } from './components/Effects'
import { LiveSystem } from './components/LiveSystem'
import { Logo } from './components/Logo'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { About, Contact, Services } from './components/Sections'
import { links, ui } from './content'
import { LangContext, useLanguage, useT, useTheme } from './prefs'

const anio = new Date().getFullYear()

function Hero() {
  const t = useT()
  const entrada = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const } })
  return (
    <section className="wrap grid min-h-[calc(100svh-9rem)] items-center gap-12 pt-28 pb-8 md:grid-cols-[1.2fr_1fr]">
      <div>
        <motion.p {...entrada(0)} className="eyebrow">{t(ui.role)}</motion.p>
        <motion.h1 {...entrada(0.08)} className="font-display text-5xl leading-[1.08] font-semibold tracking-tight text-balance lg:text-6xl">
          {t(ui.headline)} <span className="marca">{t(ui.headlineMark)}</span>
        </motion.h1>
        <motion.p {...entrada(0.16)} className="text-muted mt-7 max-w-xl text-lg leading-relaxed">{t(ui.intro)}</motion.p>
        <motion.div {...entrada(0.24)} className="mt-9 flex flex-wrap gap-3">
          <Magnet><a href="#projects" className="btn-main">{t(ui.seeProjects)}</a></Magnet>
          <Magnet><a href={links.cv} download className="btn-ghost"><LuDownload /> {t(ui.cv)}</a></Magnet>
        </motion.div>
        <motion.p {...entrada(0.32)} className="text-muted mt-8 text-sm">
          {t(ui.open)}
        </motion.p>
      </div>
      <LiveSystem />
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useLanguage()
  const [theme, setTheme] = useTheme()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Con Shift, la rueda queda para el desplazamiento horizontal del navegador (carrusel)
    const lenis = new Lenis({ anchors: true, autoRaf: true, virtualScroll: ({ event }) => !event.shiftKey })

    // Imán suave: si el scroll frena cerca del comienzo de una sección, se acomoda solo.
    // Solo con mouse o touchpad: en pantallas táctiles pelearía con la inercia del dedo.
    let snap: Snap | undefined
    if (window.matchMedia('(pointer: fine)').matches) {
      snap = new Snap(lenis, { type: 'proximity', distanceThreshold: '22%', debounce: 200, duration: 0.8 })
      // El carrusel queda afuera: es bajito y acompaña a la presentación
      snap.addElements([...document.querySelectorAll<HTMLElement>('main > section:not(:has(.cinta))')], { align: 'start', ignoreTransform: true })
    }
    return () => {
      snap?.destroy()
      lenis.destroy()
    }
  }, [])

  return (
    <LangContext.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <GlobalEffects />
        <Nav lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="bg-amber fixed inset-x-0 top-0 z-50 h-0.5 origin-left" />
        <main id="top">
          <Hero />
          <Carousel />
          <Devices />
          <Projects />
          <Services />
          <About />
          <Contact />
        </main>
        <footer className="negro bg-bg border-line border-t">
          <p className="wrap text-muted py-8 text-center text-sm">© {anio} Eric Andres Fariña · <Logo /> · Formosa, Argentina</p>
        </footer>
      </MotionConfig>
    </LangContext.Provider>
  )
}
