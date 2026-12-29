import { useState } from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { LuBuilding2, LuCopy, LuDownload, LuMail, LuScissors, LuStore, LuUtensils } from 'react-icons/lu'
import { links, services, stack, timeline, ui } from '../content'
import { useT } from '../prefs'
import { Reveal } from './Reveal'
import { sitios, TechLogo } from './TechLogo'

const iconos = [LuBuilding2, LuUtensils, LuStore, LuScissors]

export function Services() {
  const t = useT()
  return (
    <section id="services" className="bg-alt py-24 md:py-32">
      <div className="wrap">
        <h2 className="title mb-12 max-w-2xl">{t(ui.servicesTitle)}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icono = iconos[i]
            return (
              <Reveal key={s.title.es} delay={i * 0.08} className="h-full">
                <div className="foco bg-card border-line h-full rounded-3xl border p-6 transition-transform hover:-translate-y-1">
                  <Icono className="text-accent size-8" />
                  <h3 className="font-display mt-6 text-xl font-semibold">{t(s.title)}</h3>
                  <p className="text-muted mt-2 text-sm">{t(s.text)}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <h2 className="font-display mt-24 mb-8 text-3xl font-semibold">{t(ui.stackTitle)}</h2>
        <dl className="divide-line border-line divide-y border-y">
          {stack.map((g) => (
            <div key={g.title.es} className="grid gap-3 py-6 md:grid-cols-[14rem_1fr]">
              <dt className="font-semibold">{t(g.title)}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <a key={item} href={sitios[item]} target="_blank" rel="noreferrer" className="border-line bg-card hover:border-accent flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-transform hover:-translate-y-1">
                    <TechLogo name={item} /> {item}
                  </a>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function About() {
  const t = useT()
  return (
    <section id="about" className="wrap grid gap-12 py-24 md:grid-cols-2 md:py-32">
      <Reveal>
        <img src="/img/eric.jpg" alt="Eric Andres Fariña" width={112} height={112} loading="lazy" className="border-line mb-8 size-28 rounded-full border-4" />
        <h2 className="title mb-6">{t(ui.aboutTitle)}</h2>
        <p className="text-muted text-lg leading-relaxed">{t(ui.aboutText)}</p>
      </Reveal>
      <ol className="border-line space-y-10 self-center border-l pl-8">
        {timeline.map((h, i) => (
          <li key={h.title.es} className="relative">
            <span className="bg-accent absolute top-1.5 -left-[2.3rem] size-3 rounded-full" />
            <Reveal delay={i * 0.1}>
              <p className="text-accent text-sm font-semibold">{t(h.when)}</p>
              <p className="mt-1 font-medium">{t(h.title)}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Contact() {
  const t = useT()
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2500)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }
  return (
    <section id="contact" className="negro bg-bg py-24 text-center md:py-32">
      <Reveal className="wrap">
        <h2 className="title mx-auto max-w-2xl">{t(ui.contactTitle)}</h2>
        <p className="text-muted mt-4 text-lg">{t(ui.contactText)}</p>
        <a href={`mailto:${links.email}`} className="btn-main mt-10 max-w-full break-all">
          <LuMail className="shrink-0" /> {links.email}
        </a>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={copiar} className="btn-ghost"><LuCopy /> <span aria-live="polite">{t(copiado ? ui.copied : ui.copy)}</span></button>
          <a href={links.github} target="_blank" rel="noreferrer" className="btn-ghost"><FaGithub /> GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn-ghost"><FaLinkedinIn /> LinkedIn</a>
          <a href={links.cv} download className="btn-ghost"><LuDownload /> {t(ui.cv)}</a>
        </div>
      </Reveal>
    </section>
  )
}
