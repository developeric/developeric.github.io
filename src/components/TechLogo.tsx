import type { IconType } from 'react-icons'
import { FaFileExcel } from 'react-icons/fa6'
import { LuLock, LuPalette, LuWebhook } from 'react-icons/lu'
import {
  SiCss, SiDocker, SiExpo, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript, SiJira, SiJsonwebtokens, SiMongodb,
  SiMiro, SiMongoose, SiNeon, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSequelize, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiVite,
} from 'react-icons/si'

// [icono, color de la marca]. Sin color: usa el del texto (logos negros, para que se vean en modo oscuro).
const logos: Record<string, [IconType, string?]> = {
  React: [SiReact, '#149eca'],
  'React Native': [SiReact, '#149eca'],
  Expo: [SiExpo],
  TypeScript: [SiTypescript, '#3178c6'],
  JavaScript: [SiJavascript, '#d4a900'],
  'Tailwind CSS': [SiTailwindcss, '#06a5d0'],
  Vite: [SiVite, '#8b5cf6'],
  HTML: [SiHtml5, '#e34f26'],
  CSS: [SiCss, '#7b4fc9'],
  'Node.js': [SiNodedotjs, '#4f9a41'],
  Express: [SiExpress],
  'express-validator': [SiExpress],
  'REST APIs': [LuWebhook, '#e0662a'],
  JWT: [SiJsonwebtokens, '#d63aff'],
  bcrypt: [LuLock, '#c98a00'],
  Python: [SiPython, '#3776ab'],
  PostgreSQL: [SiPostgresql, '#4f7fc4'],
  Sequelize: [SiSequelize, '#2f9fd6'],
  MongoDB: [SiMongodb, '#47a248'],
  Mongoose: [SiMongoose, '#c0392b'],
  Supabase: [SiSupabase, '#2fb67c'],
  Neon: [SiNeon, '#12b886'],
  Firebase: [SiFirebase, '#e8890c'],
  Vercel: [SiVercel],
  Git: [SiGit, '#f05032'],
  GitHub: [SiGithub],
  Docker: [SiDocker, '#2496ed'],
  Jira: [SiJira, '#2684ff'],
  Miro: [SiMiro, '#e0a800'],
  Excel: [FaFileExcel, '#1f8a4c'], // ícono genérico de Excel
  Canva: [LuPalette, '#00b4bd'], // la librería no trae el logo de Canva
}

/** Página oficial (o de referencia) de cada tecnología. */
export const sitios: Record<string, string> = {
  'React': 'https://react.dev',
  'React Native': 'https://reactnative.dev',
  'Expo': 'https://expo.dev',
  'TypeScript': 'https://www.typescriptlang.org',
  'JavaScript': 'https://developer.mozilla.org/es/docs/Web/JavaScript',
  'Tailwind CSS': 'https://tailwindcss.com',
  'Vite': 'https://vite.dev',
  'HTML': 'https://developer.mozilla.org/es/docs/Web/HTML',
  'CSS': 'https://developer.mozilla.org/es/docs/Web/CSS',
  'Node.js': 'https://nodejs.org',
  'Express': 'https://expressjs.com',
  'express-validator': 'https://express-validator.github.io',
  'REST APIs': 'https://developer.mozilla.org/es/docs/Glossary/REST',
  'JWT': 'https://jwt.io',
  'bcrypt': 'https://www.npmjs.com/package/bcrypt',
  'Python': 'https://www.python.org',
  'PostgreSQL': 'https://www.postgresql.org',
  'Sequelize': 'https://sequelize.org',
  'MongoDB': 'https://www.mongodb.com',
  'Mongoose': 'https://mongoosejs.com',
  'Supabase': 'https://supabase.com',
  'Neon': 'https://neon.com',
  'Firebase': 'https://firebase.google.com',
  'Vercel': 'https://vercel.com',
  'Git': 'https://git-scm.com',
  'GitHub': 'https://github.com',
  'Docker': 'https://www.docker.com',
  'Jira': 'https://www.atlassian.com/software/jira',
  'Canva': 'https://www.canva.com',
  'Miro': 'https://miro.com',
  'Excel': 'https://www.microsoft.com/microsoft-365/excel',
}

export function TechLogo({ name }: { name: string }) {
  const [Icono, color] = logos[name] ?? []
  return Icono ? <Icono aria-hidden className="size-5 shrink-0" style={{ color }} /> : null
}
