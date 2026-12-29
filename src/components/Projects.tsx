import { LuArrowUpRight, LuCheck } from 'react-icons/lu'
import { agents, projects, ui, type Project } from '../content'
import { useT } from '../prefs'
import { Lupa } from './Lupa'
import { Reveal } from './Reveal'

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => <li key={s} className="chip">{s}</li>)}
    </ul>
  )
}

function CodeLink({ href, name }: { href: string; name: string }) {
  const t = useT()
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-accent inline-flex items-center gap-1 font-semibold hover:underline" aria-label={`${t(ui.code)}: ${name}`}>
      {t(ui.code)} <LuArrowUpRight />
    </a>
  )
}

function ProjectCard({ p, invertida }: { p: Project; invertida: boolean }) {
  const t = useT()
  return (
    <Reveal>
      <article className={`foco border-line bg-card grid overflow-clip rounded-3xl border ${p.image ? 'md:grid-cols-2' : ''}`}>
        <div className="flex flex-col gap-5 p-7 md:p-10">
          <p className="text-accent text-xs font-bold tracking-widest uppercase">{t(p.role)}</p>
          <div>
            <h3 className="font-display text-3xl font-semibold">{p.name}</h3>
            <p className="mt-1 font-medium">{t(p.kind)}</p>
          </div>
          <p className="text-muted">{t(p.text)}</p>
          <ul className={`gap-2 text-sm ${p.image ? 'grid' : 'grid md:grid-cols-2'}`}>
            {p.points.map((punto) => (
              <li key={punto.es} className="flex gap-2">
                <LuCheck className="text-accent mt-0.5 shrink-0" /> {t(punto)}
              </li>
            ))}
          </ul>
          <Chips items={p.stack} />
          <CodeLink href={p.repo} name={p.name} />
        </div>
        {p.image && (
          <div className={`bg-alt relative flex min-h-72 items-center justify-center overflow-clip p-6 md:p-10 ${invertida ? 'md:order-first' : ''}`}>
            {p.image.phone ? (
              <div className="w-60 rounded-[2rem] border-8 border-[#1b1714] shadow-xl">
                <Lupa src={p.image.src} alt={t(p.image.alt)} radio={24} />
              </div>
            ) : (
              <div className="border-line w-full rounded-xl border shadow-xl">
                <Lupa src={p.image.src} alt={t(p.image.alt)} />
              </div>
            )}
          </div>
        )}
      </article>
    </Reveal>
  )
}

export function Projects() {
  const t = useT()
  return (
    <section id="projects" className="wrap py-24 md:py-32">
      <h2 className="title mb-12">{t(ui.projectsTitle)}</h2>
      <div className="space-y-8">
        {projects.map((p, i) => <ProjectCard key={p.name} p={p} invertida={i % 2 === 1} />)}
      </div>

      <h3 className="font-display mt-24 mb-8 text-3xl font-semibold">{t(ui.aiTitle)}</h3>
      <div className="grid gap-8 md:grid-cols-2">
        {agents.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.1} className="h-full">
            <article className="foco border-line bg-card flex h-full flex-col gap-5 rounded-3xl border p-7">
              <p className="text-accent text-xs font-bold tracking-widest uppercase">{t(a.role)}</p>
              <h4 className="font-display text-2xl font-semibold">{a.name}</h4>
              <p className="text-muted">{t(a.text)}</p>
              <figure className="negro bg-bg space-y-2 rounded-2xl p-4 text-sm">
                <figcaption className="text-muted text-xs">{t(ui.example)}</figcaption>
                <p className="bg-accent text-on-accent ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm px-4 py-2">{t(a.ask)}</p>
                <p className="bg-card w-fit max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-2">{t(a.answer)}</p>
              </figure>
              <div className="mt-auto space-y-5">
                <Chips items={a.stack} />
                <CodeLink href={a.repo} name={a.name} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
