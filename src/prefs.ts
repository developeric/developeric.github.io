import { createContext, useContext, useEffect, useState } from 'react'
import type { Lang } from './content'

export type Theme = 'system' | 'light' | 'dark'

const leer = (clave: string) => {
  try {
    return localStorage.getItem(clave)
  } catch {
    return null
  }
}
const guardar = (clave: string, valor: string) => {
  try {
    localStorage.setItem(clave, valor)
  } catch {
    /* sin almacenamiento: la preferencia dura hasta recargar */
  }
}

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => {
    const guardado = leer('idioma')
    if (guardado === 'es' || guardado === 'en') return guardado
    return navigator.language.startsWith('es') ? 'es' : 'en'
  })
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const change = (l: Lang) => {
    guardar('idioma', l)
    setLang(l)
  }
  return [lang, change] as const
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const t = leer('tema')
    return t === 'light' || t === 'dark' ? t : 'system'
  })
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const aplicar = () => document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && media.matches))
    aplicar()
    media.addEventListener('change', aplicar)
    return () => media.removeEventListener('change', aplicar)
  }, [theme])
  const change = (t: Theme) => {
    guardar('tema', t)
    setTheme(t)
  }
  return [theme, change] as const
}

export const LangContext = createContext<Lang>('es')
/** t({ es, en }) devuelve el texto en el idioma activo. */
export function useT() {
  const lang = useContext(LangContext)
  return (texto: Record<Lang, string>) => texto[lang]
}
