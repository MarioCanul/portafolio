// ============================================================
//  ✏️  EDITA ESTE ARCHIVO PARA ACTUALIZAR TU PORTAFOLIO
//  Todo el contenido del sitio sale de aquí.
//  Los repositorios públicos de GitHub se cargan solos.
// ============================================================

export const GITHUB_USER = 'MarioCanul'

export const profile = {
  name: 'Mario Canul',
  role: 'Desarrollador Web Full Stack',
  location: 'Tizimín, Yucatán, México',
  // Frase corta que aparece debajo de tu nombre
  tagline:
    'Construyo aplicaciones web modernas, rápidas y fáciles de usar: del diseño de la interfaz hasta la API y la base de datos.',
  // Párrafos de la sección "Sobre mí"
  about: [
    'Soy desarrollador web con experiencia creando aplicaciones de principio a fin: interfaces con React y Next.js, APIs con Node.js y Express, y sistemas con PHP, Laravel y MySQL.',
    'Me gusta transformar ideas en productos que funcionan: puntos de venta, sistemas de pagos, calendarios, catálogos y automatizaciones. Disfruto aprender tecnologías nuevas y colaborar en equipo.',
  ],
  // Deja vacío ('') lo que no quieras mostrar
  email: '',
  linkedin: '',
  cvUrl: '', // por ejemplo: 'cv.pdf' (sin barra inicial; pon el archivo en la carpeta public/)
  github: `https://github.com/${GITHUB_USER}`,
  avatar: `https://github.com/${GITHUB_USER}.png`,
}

// Números que aparecen en el encabezado
export const stats = [
  { value: '6+', label: 'años programando' },
  { value: '25+', label: 'proyectos' },
  { value: '15+', label: 'tecnologías' },
]

// Tecnologías agrupadas. `icon` es el nombre en https://devicon.dev
export const skills: { group: string; items: { name: string; icon?: string; light?: boolean }[] }[] = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: 'react/react-original' },
      { name: 'Next.js', icon: 'nextjs/nextjs-original' },
      { name: 'TypeScript', icon: 'typescript/typescript-original' },
      { name: 'JavaScript', icon: 'javascript/javascript-original' },
      { name: 'Redux', icon: 'redux/redux-original' },
      { name: 'HTML5', icon: 'html5/html5-original' },
      { name: 'CSS3', icon: 'css3/css3-original' },
      { name: 'Gatsby', icon: 'gatsby/gatsby-original' },
      { name: 'Astro', icon: 'astro/astro-original' },
      { name: 'Hugo', icon: 'hugo/hugo-original' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs/nodejs-original' },
      { name: 'Express', icon: 'express/express-original', light: true },
      { name: 'PHP', icon: 'php/php-original' },
      { name: 'Laravel', icon: 'laravel/laravel-original' },
      { name: 'Python', icon: 'python/python-original' },
      { name: 'Java', icon: 'java/java-original' },
      { name: 'JWT' },
    ],
  },
  {
    group: 'Bases de datos y nube',
    items: [
      { name: 'MongoDB', icon: 'mongodb/mongodb-original' },
      { name: 'MySQL', icon: 'mysql/mysql-original', light: true },
      { name: 'Firebase', icon: 'firebase/firebase-original' },
      { name: 'Vercel', icon: 'vercel/vercel-original', light: true },
      { name: 'Cloudinary' },
    ],
  },
  {
    group: 'Herramientas',
    items: [
      { name: 'Git', icon: 'git/git-original' },
      { name: 'GitHub', icon: 'github/github-original', light: true },
      { name: 'VS Code', icon: 'vscode/vscode-original' },
    ],
  },
]

// Experiencia laboral (la más reciente primero).
export const experience = [
  {
    role: 'Desarrollador Front End',
    company: 'Revenatium · Cancún',
    period: 'Sep 2021 — Actualidad',
    description:
      'Desarrollo de funcionalidades para un booking engine (motor de reservas) y herramientas de administración hotelera. Lo más reciente: sitios con Astro.',
    tech: ['React', 'TypeScript', 'Next.js', 'Hugo', 'Astro'],
  },
  {
    role: 'Desarrollador de Software',
    company: 'INE · CDMX',
    period: 'Feb 2021 — Jun 2021',
    description: 'Creación y soporte de software para un proyecto electoral.',
    tech: ['Java', 'JSP', 'Servlets', 'Hibernate'],
  },
  {
    role: 'Maquetación web (freelance)',
    company: 'Royal Resort · Tizimín',
    period: 'Feb 2021 — Abr 2021',
    description:
      'Maquetación de interfaces para restaurantes, control de versiones en Bitbucket y soporte después de la entrega.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bitbucket'],
  },
  {
    role: 'Desarrollador Web',
    company: 'intOr · Mérida',
    period: 'Feb 2020 — Feb 2021',
    description:
      'Frontend con JavaScript, PHP y React; backend con Node.js, Express y Laravel.',
    tech: ['React', 'Node.js', 'Express', 'PHP', 'Laravel'],
  },
]

// Proyectos destacados. Aquí puedes poner también proyectos PRIVADOS
// o de otras personas en los que colaboraste (no salen solos de GitHub).
export const featuredProjects: {
  title: string
  description: string
  tech: string[]
  repo?: string
  demo?: string
  images?: string[] // hasta 3 capturas en public/projects/<slug>/ (ruta sin "/" inicial)
  collab?: boolean // true = proyecto en el que colaboraste
}[] = [
  {
    title: 'Vendy',
    description:
      'Punto de venta SaaS para negocios en México que funciona sin internet, con una base de datos aislada por cliente y facturación electrónica (CFDI).',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    collab: true,
    images: ['projects/vendy/1.webp', 'projects/vendy/2.webp', 'projects/vendy/3.webp'],
  },
  {
    title: 'DELIGO — App de delivery',
    description:
      'App móvil de delivery con roles de cliente, repartidor y restaurante: pagos con Stripe y seguimiento de pedidos en tiempo real.',
    tech: ['React Native', 'Expo', 'React Query', 'Stripe'],
    collab: true,
    images: ['projects/deligo/1.webp', 'projects/deligo/2.webp', 'projects/deligo/3.webp'],
  },
  {
    title: 'D&D con IA',
    description:
      'Partidas de Dungeons & Dragons narradas por una IA como dungeon master, con sesiones multijugador y entrada y salida por voz.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AI SDK'],
    images: ['projects/dnd/1.webp', 'projects/dnd/2.webp'],
  },
  {
    title: 'Ghibli App',
    description: 'Catálogo de películas de Studio Ghibli con búsqueda y sinopsis, consumiendo una API pública.',
    tech: ['React', 'Material UI', 'Axios'],
    repo: 'https://github.com/MarioCanul/Ghibli-App',
    demo: 'https://mariocanul.github.io/Ghibli-App/',
    images: ['projects/ghibli/1.webp', 'projects/ghibli/2.webp', 'projects/ghibli/3.webp'],
  },
  {
    title: 'Módulo de inglés',
    description:
      'Plataforma escolar de inglés con roles de administrador, maestros y alumnos; frontend en React y API en Node.',
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    repo: 'https://github.com/MarioCanul/Modulo',
    images: ['projects/modulo/1.webp', 'projects/modulo/2.webp', 'projects/modulo/3.webp'],
  },
  {
    title: 'Automated Reels',
    description: 'Programa en Python que automatiza la creación de reels para redes sociales.',
    tech: ['Python'],
    repo: 'https://github.com/MarioCanul/automatedReels',
  },
  {
    title: 'Calendar App',
    description:
      'Agenda de citas en calendario con CRUD de notas, React + Redux y backend en Node con JWT.',
    tech: ['React', 'Redux', 'Node.js', 'JWT'],
    repo: 'https://github.com/MarioCanul/CalendarApp',
    images: ['projects/calendar/1.webp', 'projects/calendar/2.webp', 'projects/calendar/3.webp'],
  },
  {
    title: 'Journal App',
    description: 'Aplicación de notas con subida de imágenes, Redux y Firebase.',
    tech: ['React', 'Redux', 'Firebase'],
    repo: 'https://github.com/MarioCanul/journalApp',
    images: ['projects/journal/1.webp', 'projects/journal/2.webp'],
  },
  {
    title: 'Phone Services',
    description: 'Sistema de pago de servicios telefónicos.',
    tech: ['PHP', 'MySQL'],
    repo: 'https://github.com/MarioCanul/PhoneServicies',
    images: ['projects/phone-services/1.webp', 'projects/phone-services/3.webp', 'projects/phone-services/2.webp'],
  },
]

// Repos de GitHub que NO quieres mostrar en la sección automática
export const hiddenRepos = [
  'MarioCanul',
  'allritmoTest',
  'portafolio',
  'my_profile',
  'gatsbyExample',
  'mis-Customs-Hooks',
  'FishDream',
  'Fundamentos-Node',
  'Crud',
]
