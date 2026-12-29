// Todos los textos del sitio. Para editar algo, cambialo en "es" y en "en".
export type Lang = 'es' | 'en'
type T = Record<Lang, string>

export const links = {
  email: 'ericfarinandres@gmail.com',
  github: 'https://github.com/developeric',
  linkedin: 'https://www.linkedin.com/in/eric-andres-fari%C3%B1a-636b5a38b/',
  cv: '/cv/CV-Eric-Farina.pdf',
}

export const ui = {
  projects: { es: 'Proyectos', en: 'Projects' },
  services: { es: 'Servicios', en: 'Services' },
  about: { es: 'Sobre mí', en: 'About' },
  contact: { es: 'Contacto', en: 'Contact' },
  role: { es: 'Desarrollador Full Stack · Web y móvil', en: 'Full Stack Developer · Web & mobile' },
  headline: { es: 'Sistemas de gestión claros para', en: 'Clear management systems for' },
  headlineMark: { es: 'negocios reales.', en: 'real businesses.' },
  intro: {
    es: 'Soy Eric, alias Developeric. Desde Formosa, Argentina, construyo aplicaciones con React, React Native y Node.js: del panel del dueño al celular del cliente.',
    en: 'I’m Eric, a.k.a. Developeric. From Formosa, Argentina, I build apps with React, React Native and Node.js: from the owner’s dashboard to the customer’s phone.',
  },
  seeProjects: { es: 'Ver proyectos', en: 'See projects' },
  cv: { es: 'Descargar CV', en: 'Download CV (Spanish)' },
  open: { es: 'Disponible para empleo y proyectos freelance', en: 'Open to full-time roles and freelance work' },
  devicesEye: { es: 'Multiplataforma', en: 'Cross-platform' },
  devicesTitle: { es: 'El mismo sistema en PC, notebook y celular.', en: 'One system on desktop, laptop and phone.' },
  devicesText: {
    es: 'Cada pantalla tiene su propia disposición: menú lateral en la computadora, menú inferior en el teléfono.',
    en: 'Each screen gets its own layout: a sidebar on computers, a bottom bar on phones.',
  },
  projectsTitle: { es: 'Lo que construí', en: 'What I’ve built' },
  aiTitle: { es: 'Agentes de inteligencia artificial', en: 'AI agents' },
  code: { es: 'Ver código', en: 'View code' },
  example: { es: 'Ejemplo', en: 'Example' },
  servicesTitle: { es: 'Sistemas a la medida de tu rubro', en: 'Software shaped around your business' },
  stackTitle: { es: 'Con qué trabajo', en: 'My toolbox' },
  aboutTitle: { es: 'Sobre mí', en: 'About me' },
  aboutText: {
    es: 'Soy Técnico Superior en Desarrollo de Software Multiplataforma, recibido en el Instituto Politécnico Formosa. Me especializo en frontend, autenticación y gestión de roles, y facilito el trabajo diario de un negocio con un sistema fácil de usar.',
    en: 'I hold an Advanced Technician degree in Cross-Platform Software Development from Instituto Politécnico Formosa. I focus on frontend, authentication and role management, and I make a business’s daily work easier with software that’s simple to use.',
  },
  contactTitle: { es: '¿Tenés un proyecto o una vacante?', en: 'Have a project or an open role?' },
  contactText: { es: 'Escribime y lo conversamos.', en: 'Drop me a line and let’s talk.' },
  copy: { es: 'Copiar email', en: 'Copy email' },
  copied: { es: 'Email copiado', en: 'Email copied' },
  theme: { es: 'Cambiar tema', en: 'Change theme' },
  system: { es: 'Sistema', en: 'System' },
  light: { es: 'Claro', en: 'Light' },
  dark: { es: 'Oscuro', en: 'Dark' },
} satisfies Record<string, T>

export type Project = {
  name: string
  kind: T
  role: T
  text: T
  points: T[]
  stack: string[]
  repo: string
  image?: { src: string; phone?: boolean; alt: T }
}

export const projects: Project[] = [
  {
    name: 'La Nueva Recova',
    kind: { es: 'Pedidos y reparto de viandas', en: 'Meal ordering and delivery' },
    role: { es: 'Desarrollo individual · En curso', en: 'Solo project · In progress' },
    text: {
      es: 'Una app instalable para que los clientes pidan sus comidas de la semana y el equipo cocine y reparta sin planillas.',
      en: 'An installable app where customers order their weekly meals and the team cooks and delivers without spreadsheets.',
    },
    points: [
      { es: 'Roles para clientes, cocina, reparto y administración', en: 'Roles for customers, kitchen, couriers and admins' },
      { es: 'Resumen de platos a preparar y pedidos automáticos según el plan', en: 'Cooking summary and automatic orders from each plan' },
      { es: 'Seguimiento del repartidor en el mapa y avisos push', en: 'Live courier tracking on a map and push notifications' },
      { es: 'Ficha de clientes: platos más pedidos, bajas y restablecer PIN', en: 'Customer records: top dishes, deactivation and PIN reset' },
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Vercel'],
    repo: 'https://github.com/developeric/ViandasLaNuevaRecova',
    image: { src: '/img/viandas.jpg', phone: true, alt: { es: 'Pantalla de ingreso de La Nueva Recova en un celular', en: 'La Nueva Recova sign-in screen on a phone' } },
  },
  {
    name: 'Kiosco System',
    kind: { es: 'Punto de venta y gestión para kioscos', en: 'Point of sale for corner shops' },
    role: { es: 'Desarrollo individual', en: 'Solo project' },
    text: {
      es: 'Pensado para los kioscos de Formosa: vender rápido, saber cuánta plata hay en caja y no perder el control del stock.',
      en: 'Designed for kiosks in Formosa: sell fast, know what’s in the till and keep stock under control.',
    },
    points: [
      { es: 'Escaneo con lector o cámara, turnos y arqueo de caja', en: 'Barcode scanner or camera, shifts and cash counts' },
      { es: 'Inventario con Excel, ganancias y cuentas fiadas', en: 'Inventory with Excel, profits and store credit' },
      { es: 'Empleados con PIN, bloqueo por intentos y auditoría', en: 'Staff PINs, lockout and audit log' },
      { es: 'Sigue vendiendo sin internet y sincroniza después', en: 'Keeps selling offline and syncs later' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Supabase', 'PWA'],
    repo: 'https://github.com/developeric/Kiosco_System',
    image: { src: '/img/kiosco-notebook.jpg', alt: { es: 'Panel de ventas del sistema de kioscos', en: 'Sales dashboard of the kiosk system' } },
  },
  {
    name: 'CAPyMEF',
    kind: { es: 'Gestión de socios de una cámara de pymes', en: 'Membership platform for an SME chamber' },
    role: { es: 'Frontend · Equipo de 3', en: 'Frontend · Team of 3' },
    text: {
      es: 'Plataforma de la Cámara de Pequeñas y Medianas Empresas de Formosa, desarrollada como práctica profesional.',
      en: 'Platform for Formosa’s Chamber of Small and Medium Businesses, built during a professional internship.',
    },
    points: [
      { es: 'Sitio público, área de socios y panel de administración', en: 'Public site, member area and admin panel' },
      { es: 'Cuotas con pago online mediante Mercado Pago', en: 'Online fee payments with Mercado Pago' },
      { es: 'Noticias, notificaciones y eventos con mapa', en: 'News, notifications and events with maps' },
      { es: 'Rutas protegidas según el rol del usuario', en: 'Role-based protected routes' },
    ],
    stack: ['React', 'Tailwind CSS', 'Leaflet', 'Node.js', 'Sequelize', 'PostgreSQL', 'Neon'],
    repo: 'https://github.com/Anita155-DSM/CAPYMEF-2026',
    image: { src: '/img/capymef.jpg', alt: { es: 'Panel de administración de CAPyMEF', en: 'CAPyMEF admin dashboard' } },
  },
]

export const agents = [
  {
    name: 'HumanIA Contratos',
    role: { es: 'Frontend · Proyecto en equipo', en: 'Frontend · Team project' },
    text: {
      es: 'Agente que arma contratos laborales a partir de lenguaje natural y documentos. La IA solo extrae los datos; las cláusulas y la aprobación quedan en manos de personas.',
      en: 'An agent that drafts employment contracts from plain language and documents. The AI only extracts data; clauses and approval stay with people.',
    },
    ask: { es: 'Contratá a Ana Gómez como administrativa desde el 1 de marzo.', en: 'Hire Ana Gómez as an administrative assistant from March 1.' },
    answer: { es: 'Anoté puesto y fecha de inicio. Me faltan DNI y sueldo.', en: 'Got the position and start date. I still need ID number and salary.' },
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'LangGraph', 'Ollama', 'ChromaDB'],
    repo: 'https://github.com/silveraMatu/python-tp-final/tree/developeric',
  },
  {
    name: 'GastoBot',
    role: { es: 'Agente de finanzas personales', en: 'Personal finance agent' },
    text: {
      es: 'Registra, consulta y analiza gastos conversando. Responde con datos reales de su base, usando herramientas con validación.',
      en: 'Records, queries and analyzes expenses through chat. It answers from real database data using validated tools.',
    },
    ask: { es: '¿Cuánto gasté en salidas la semana pasada?', en: 'How much did I spend on going out last week?' },
    answer: { es: 'La semana pasada gastaste $18.500 en salidas.', en: 'Last week you spent 18,500 pesos on going out.' },
    stack: ['Python', 'Google ADK', 'LiteLLM', 'Ollama', 'SQLite'],
    repo: 'https://github.com/developeric/agent_adk_eric_farina',
  },
]

export const services: { title: T; text: T }[] = [
  {
    title: { es: 'Empresas e instituciones', en: 'Companies and institutions' },
    text: { es: 'Socios, cobros, reportes y permisos por rol.', en: 'Members, payments, reports and role permissions.' },
  },
  {
    title: { es: 'Restaurantes y viandas', en: 'Restaurants and meal services' },
    text: { es: 'Menús, pedidos, cocina y reparto con ubicación.', en: 'Menus, orders, kitchen and tracked delivery.' },
  },
  {
    title: { es: 'Comercios', en: 'Shops' },
    text: { es: 'Ventas, stock, caja, empleados y ganancias.', en: 'Sales, stock, cash, staff and profits.' },
  },
  {
    title: { es: 'Barberías y servicios', en: 'Barbershops and services' },
    text: { es: 'Turnos, clientes y agenda desde el celular.', en: 'Bookings, clients and schedules from a phone.' },
  },
]

export const stack: { title: T; items: string[] }[] = [
  { title: { es: 'Web y móvil', en: 'Web and mobile' }, items: ['React', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'HTML', 'CSS'] },
  { title: { es: 'Backend', en: 'Backend' }, items: ['Node.js', 'Express', 'express-validator', 'REST APIs', 'JWT', 'bcrypt', 'Python'] },
  { title: { es: 'Datos', en: 'Data' }, items: ['PostgreSQL', 'Sequelize', 'MongoDB', 'Mongoose', 'Supabase', 'Neon', 'Firebase'] },
  { title: { es: 'Entrega y equipo', en: 'Delivery and teamwork' }, items: ['Vercel', 'Git', 'GitHub', 'Docker', 'Jira', 'Miro', 'Excel', 'Canva'] },
]

export const timeline = [
  {
    when: { es: '2026', en: '2026' },
    title: { es: 'Plataforma de socios y pagos online para la Cámara de Pymes de Formosa', en: 'Membership and online payments platform for Formosa’s SME Chamber' },
  },
  {
    when: { es: '2025 – 2026', en: '2025 – 2026' },
    title: { es: 'Tecnicatura Superior en Desarrollo de Software Multiplataforma · Instituto Politécnico Formosa', en: 'Advanced Technician in Cross-Platform Software Development · Instituto Politécnico Formosa' },
  },
  {
    when: { es: 'Idiomas', en: 'Languages' },
    title: { es: 'Español (nativo) · Inglés (intermedio)', en: 'Spanish (native) · English (intermediate)' },
  },
]
