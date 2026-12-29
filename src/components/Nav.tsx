import { LuMonitor, LuMoon, LuSun } from 'react-icons/lu'
import { ui, type Lang } from '../content'
import { useT, type Theme } from '../prefs'
import { Logo } from './Logo'

const siguiente: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' }
const icono = { system: LuMonitor, light: LuSun, dark: LuMoon }

type Props = { lang: Lang; setLang: (l: Lang) => void; theme: Theme; setTheme: (t: Theme) => void }

export function Nav({ lang, setLang, theme, setTheme }: Props) {
  const t = useT()
  const Icono = icono[theme]
  const nombreTema = `${t(ui.theme)}: ${t(ui[theme])}`
  return (
    <header className="border-line/60 bg-bg/95 fixed inset-x-0 top-0 z-40 border-b">
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="text-base sm:text-lg">
          <Logo />
        </a>
        <ul className="text-muted hidden gap-8 text-sm font-medium md:flex">
          {([['#projects', ui.projects], ['#services', ui.services], ['#about', ui.about], ['#contact', ui.contact]] as const).map(([href, texto]) => (
            <li key={href}>
              <a href={href} className="hover:text-fg transition-colors">{t(texto)}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')} className="border-line hover:border-accent h-9 rounded-full border px-3 text-xs font-bold" aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <button onClick={() => setTheme(siguiente[theme])} className="border-line hover:border-accent grid size-9 place-items-center rounded-full border" aria-label={nombreTema} title={nombreTema}>
            <Icono />
          </button>
        </div>
      </nav>
    </header>
  )
}
