import type { ImageSourcePropType } from 'react-native'

export type Lang = 'es' | 'en'

// ---------- Datos que no cambian con el idioma ----------
export const links = {
  name: 'Jorge Calcerrada Sánchez-Mateos',
  shortName: 'Jorge Calcerrada',
  location: 'Paiporta, Valencia',
  cv: '/cv-jorge-calcerrada.pdf',
  email: 'calcerradasanchezjorge@gmail.com',
  github: 'https://github.com/calcerritor3000',
  linkedin: 'https://www.linkedin.com/in/jorge-calcerrada-s%C3%A1nchez-mateos-aa3570333/',
  photo: require('../../assets/jorge.jpg') as ImageSourcePropType,
}

export interface Project {
  id: string
  title: string
  tag: string
  period: string
  description: string
  highlights: string[]
  stack: string[]
  image?: ImageSourcePropType
  imageDark?: ImageSourcePropType
  repo?: string
  demo?: string
  note?: string
  demoLabel?: string
  video?: string
  poster?: string
  /** La decisión que tomé yo en el proyecto y por qué (se muestra destacada) */
  decision?: string
}

export interface TimelineItem {
  title: string
  place: string
  period: string
  text: string
}

export interface Content {
  profile: { role: string; availability: string; intro: string }
  nav: { id: string; label: string }[]
  ui: {
    explore3d: string
    portfolio3d: string
    enter3d: string
    seeProjects: string
    downloadCv: string
    writeMe: string
    lightMode: string
    darkMode: string
    openMenu: string
    photoAlt: string
    seeDemo: string
    seeCode: string
    langSwitch: string
    decision: string
  }
  hero: { title: string[]; accentIndex: number; breakBefore: number }
  stats: { value: string; label: string }[]
  about: { eyebrow: string; title: string; paragraphs: string[]; facts: { label: string; value: string }[] }
  now: { title: string; updated: string; items: { label: string; value: string }[] }
  method: { eyebrow: string; title: string; subtitle: string; steps: { title: string; text: string }[] }
  world3d: { eyebrow: string; title: string; subtitle: string; items: { title: string; text: string }[]; controls: string; cta: string; imageAlt: string }
  spotlight: {
    badge: string
    kicker: string
    tagline: string
    text: string
    features: string[]
    cta: string
    videoLabel: string
  }
  projectsSection: { eyebrow: string; title: string; subtitle: string }
  projects: Project[]
  skillsSection: { eyebrow: string; title: string; subtitle: string }
  skills: { group: string; items: string[] }[]
  journeySection: { eyebrow: string; title: string; experience: string; education: string }
  experience: TimelineItem[]
  education: TimelineItem[]
  contact: {
    title: string
    text: string
    form: { name: string; email: string; message: string; send: string; sent: string; hint: string; errors: { name: string; email: string; message: string } }
    subject: string
  }
  footer: string
}

const TASKORIT_MEDIA = {
  image: require('../../assets/projects/mis-tareas.jpg') as ImageSourcePropType,
  imageDark: require('../../assets/projects/mis-tareas-oscuro.jpg') as ImageSourcePropType,
  repo: 'https://github.com/calcerritor3000/gestor-tareas',
  demo: 'https://gestor-tareas.expo.app/',
  video: '/taskorit-anuncio.mp4',
  poster: '/taskorit-poster.jpg',
}

const TECH = {
  taskorit: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'AsyncStorage'],
  qr: ['React', 'Vite', 'Node.js', 'Express', 'SQLite', 'Stripe', 'PWA'],
  cvn: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'PWA'],
  fichajes: ['Next.js', 'React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
  menteloca: ['ChatGPT', 'Claude', 'ElevenLabs', 'DALL·E', 'Prompt engineering'],
}

const YOUTUBE = 'https://www.youtube.com/@MenteLoca-y4z'

const REPOS = {
  qr: 'https://github.com/calcerritor3000/App-QR',
  cvn: 'https://github.com/calcerritor3000/TFG-Sistema-de-Gesti-n-de-Alertas---CVN-24-7-Noticias-Calce',
}

// ---------- Español ----------
const es: Content = {
  profile: {
    role: 'Desarrollador de Aplicaciones Multiplataforma',
    availability: 'Disponible para incorporación inmediata',
    intro:
      'Terminé DAM en 2026 después de tres prácticas en empresa. He publicado Taskorit, una app de tareas para Android, iOS y web, y ahora estudio un máster en IA. Busco mi primer puesto como desarrollador.',
  },
  nav: [
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'taskorit', label: 'Taskorit' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'mundo-3d', label: 'Portafolio 3D' },
    { id: 'metodo', label: 'Cómo trabajo' },
    { id: 'tecnologias', label: 'Tecnologías' },
    { id: 'trayectoria', label: 'Trayectoria' },
    { id: 'contacto', label: 'Contacto' },
  ],
  ui: {
    explore3d: 'Explorar en 3D',
    portfolio3d: 'Portafolio 3D',
    enter3d: 'Entrar en 3D',
    seeProjects: 'Ver proyectos',
    downloadCv: 'Descargar CV',
    writeMe: 'Escríbeme',
    lightMode: 'Activar modo claro',
    darkMode: 'Activar modo oscuro',
    openMenu: 'Abrir menú',
    photoAlt: 'Foto de Jorge Calcerrada',
    seeDemo: 'Ver demo',
    seeCode: 'Ver código',
    langSwitch: 'View in English',
    decision: 'Decisión clave',
  },
  hero: { title: ['Soy', 'Jorge.', 'Hago', 'apps', 'móviles', 'y', 'web,', 'y', 'las', 'publico.'], accentIndex: 1, breakBefore: 2 },
  stats: [
    { value: '4', label: 'proyectos completos' },
    { value: '3', label: 'prácticas en empresas' },
    { value: 'DAM', label: 'ciclo terminado en 2026' },
    { value: 'B1', label: 'inglés (Trinity)' },
  ],
  about: {
    eyebrow: 'Sobre mí',
    title: 'Un poco más de mí',
    paragraphs: [
      'Empecé en la informática por los sistemas y las redes (grado medio en SMR) y ahí descubrí que lo que de verdad me gustaba era crear cosas. Por eso hice el ciclo superior de DAM, y desde entonces no he parado de programar.',
      'En mis prácticas en K2asoft y TiaTools trabajé en proyectos reales: desde Java y tecnologías web hasta una aplicación completa de fichajes con Next.js y Firebase. En paralelo hice mi TFG, CVN Alertas, y mis propias apps como Taskorit.',
      'Ahora estoy haciendo un máster en Inteligencia Artificial y busco mi primer puesto como desarrollador, en un equipo donde pueda aportar desde el primer día, aprender de gente con experiencia y seguir creciendo.',
    ],
    facts: [
      { label: 'Ubicación', value: 'Paiporta, Valencia' },
      { label: 'Formación', value: 'DAM · Máster en IA (en curso)' },
      { label: 'Busco', value: 'Primer puesto como desarrollador' },
      { label: 'Idiomas', value: 'Castellano nativo · Inglés B1' },
    ],
  },
  now: {
    title: 'Ahora mismo',
    updated: 'Actualizado en noviembre de 2026',
    items: [
      { label: 'Estudiando', value: 'Máster en Inteligencia Artificial (Big School)' },
      { label: 'Último proyecto', value: 'MenteLoca: vídeos de divulgación hechos con IA' },
      { label: 'En producción', value: 'Taskorit y este portafolio (web y 3D)' },
      { label: 'Busco', value: 'Mi primer puesto como desarrollador, en Valencia o en remoto' },
    ],
  },
  world3d: {
    eyebrow: 'Portafolio 3D',
    title: 'Este portafolio también se puede recorrer',
    subtitle: 'Hice una versión en 3D: un pequeño mundo por el que te mueves con un muñeco y vas encontrando mis proyectos.',
    items: [
      { title: 'Proyectos en carteles', text: 'Cada proyecto tiene su cartel, con captura, tecnologías y enlaces a la demo y al código.' },
      { title: 'CV y contacto', text: 'Mi habitación, el CV, GitHub, LinkedIn y el correo, cada uno en su sitio del mapa.' },
      { title: 'Minijuegos', text: 'Una bolera y un campo de fútbol. No sirven para nada, pero me lo pasé bien haciéndolos.' },
    ],
    controls: 'Ordenador: WASD o flechas para moverte y E para interactuar. Móvil: joystick y botones en pantalla.',
    cta: 'Entrar al portafolio 3D',
    imageAlt: 'Vista desde arriba del portafolio 3D: la plaza central, los carteles de proyectos y los enlaces',
  },
  method: {
    eyebrow: 'Método',
    title: 'Cómo trabajo',
    subtitle: 'Uso la IA para ir más rápido, pero las decisiones y la revisión son mías.',
    steps: [
      { title: 'Entender', text: 'Qué problema hay, para quién, y qué se queda fuera de la primera versión.' },
      { title: 'Diseñar', text: 'Primero los datos y las pantallas; después el código.' },
      { title: 'Programar con IA', text: 'Claude y ChatGPT me ayudan a escribir código. Leo y entiendo cada cambio antes de aceptarlo.' },
      { title: 'Probar', text: 'En el móvil y en el navegador, con lint, tipos y una comprobación automática en cada push.' },
      { title: 'Publicar', text: 'Lo que hago lo despliego: Taskorit y este portafolio están en internet, no solo en mi ordenador.' },
    ],
  },
  spotlight: {
    badge: 'Nuevo',
    kicker: 'Mi app destacada',
    tagline: 'Tu día organizado, de un vistazo.',
    text: 'Tareas, horario semanal y rachas en una sola app. Funciona en Android, iOS y web, se instala como PWA y tus datos se quedan en tu dispositivo.',
    features: ['Tareas inteligentes', 'Horario semanal', 'Rachas', 'Modo oscuro', 'Sin cuentas'],
    cta: 'Probar Taskorit gratis',
    videoLabel: 'Anuncio de Taskorit',
  },
  projectsSection: {
    eyebrow: 'Proyectos',
    title: 'Cosas que he construido',
    subtitle: 'Qué hice en cada uno y qué decidí yo, sin exagerar.',
  },
  projects: [
    {
      id: 'taskorit',
      title: 'Taskorit',
      tag: 'App móvil',
      period: '2026',
      description:
        'App para organizar el día a día: tareas, horario semanal y progreso en un solo sitio. Funciona en Android, iOS y web, y se instala en el iPhone como PWA.',
      highlights: [
        'Tarjeta "Ahora" con el bloque del horario en curso',
        'Tareas con prioridad, categoría y repetición',
        'Rachas, gráfico semanal y copia de seguridad en JSON',
        'Modo claro/oscuro y datos solo en el dispositivo',
      ],
      stack: TECH.taskorit,
      decision:
        'Los datos se guardan solo en el dispositivo, sin cuentas ni servidor. Se pierde la sincronización, pero la app no pide registrarse y no guarda datos personales de nadie.',
      demoLabel: 'Probar en el navegador',
      ...TASKORIT_MEDIA,
    },
    {
      id: 'qr',
      title: 'QR para restaurantes',
      tag: 'SaaS · Proyecto personal',
      period: '2026',
      description:
        'SaaS B2B para restaurantes: el cliente escanea un QR en la mesa, ve su cuenta, la divide a partes iguales y paga al instante con Stripe.',
      highlights: [
        'Pago de la cuenta (o de su parte) con Stripe',
        'PWA instalable y monorepo con npm workspaces',
        'API propia con base de datos SQLite local',
      ],
      stack: TECH.qr,
      decision:
        'Las reseñas de 4 y 5 estrellas van a Google y las de 1 a 3 a un formulario interno, para que el restaurante se entere de las quejas antes de que se publiquen.',
      repo: REPOS.qr,
      note: 'Aún no desplegado: se ejecuta en local (guía en el README)',
    },
    {
      id: 'menteloca',
      title: 'MenteLoca',
      tag: 'Canal de YouTube · IA generativa',
      period: '2026',
      description:
        'Canal de divulgación (ciencia, tecnología y curiosidades) producido con un flujo de trabajo de IA generativa que he montado yo: del tema al vídeo publicado.',
      highlights: [
        'Guiones con ChatGPT y Claude, a partir de prompts propios y revisión de los datos',
        'Narración con voz sintética de ElevenLabs',
        'Ilustraciones y miniaturas generadas con ChatGPT (DALL·E)',
        'Montaje con ayuda de Claude; más de 35 vídeos publicados',
      ],
      stack: TECH.menteloca,
      demo: YOUTUBE,
      demoLabel: 'Ver el canal',
    },
    {
      id: 'cvn',
      title: 'CVN Alertas',
      tag: 'TFG',
      period: '2025 — 2026',
      description:
        'Trabajo de Fin de Grado que centraliza alertas ciudadanas en la Comunidad Valenciana, con mapa interactivo, datos de DANA y meteorología, y panel de administración.',
      highlights: [
        'Mapa y listado de alertas en tiempo real',
        'Integración de datos DANA y meteorológicos',
        'Panel de administración con autenticación JWT',
        'PWA con notificaciones push',
      ],
      stack: TECH.cvn,
      repo: REPOS.cvn,
    },
    {
      id: 'fichajes',
      title: 'Web de fichajes',
      tag: 'Prácticas · TiaTools',
      period: 'Nov 2025 — Feb 2026',
      description:
        'Aplicación web para registrar la jornada laboral de los empleados: fichaje de entradas y salidas, autenticación segura y panel de administración.',
      highlights: ['Autenticación con Firebase', 'Registro de fichajes en tiempo real', 'Panel de administración', 'Interfaz responsive'],
      stack: TECH.fichajes,
      note: 'Código privado (proyecto de empresa)',
    },
  ],
  skillsSection: {
    eyebrow: 'Tecnologías',
    title: 'Con qué trabajo',
    subtitle: 'Lo que uso habitualmente y lo que estoy aprendiendo.',
  },
  skills: [
    {
      group: 'Programación',
      items: ['TypeScript', 'JavaScript', 'Java', 'HTML', 'CSS avanzado', 'Python (básico)', 'pandas', 'React', 'React Native', 'Next.js', 'Node.js', 'Express'],
    },
    { group: 'Datos y backend', items: ['MySQL', 'SQL (JOINs, agregaciones)', 'Firebase', 'APIs REST', 'JWT', 'Palantir Foundry (autodidacta)'] },
    { group: 'Herramientas y sistemas', items: ['Git', 'GitHub', 'Visual Studio', 'Expo', 'Vite', 'Windows', 'Linux', 'Redes locales'] },
    { group: 'Diseño y gestión', items: ['Diseño UX/UI', 'Metodologías ágiles', 'Trello', 'Asana', 'WordPress', 'Elementor', 'Divi', 'Oxygen'] },
    {
      group: 'Inteligencia artificial',
      items: [
        'IA generativa y LLMs',
        'Ingeniería de prompts',
        'RAG (búsqueda aumentada)',
        'Agentes de IA',
        'MCP (Model Context Protocol)',
        'Ollama y modelos en local',
        'Datos para entrenar y evaluar modelos',
        'Palantir AIP',
        'Asistentes de IA en el desarrollo',
      ],
    },
  ],
  journeySection: { eyebrow: 'Trayectoria', title: 'Experiencia y formación', experience: 'Experiencia', education: 'Formación' },
  experience: [
    {
      title: 'Prácticas de Desarrollo (DAM)',
      place: 'TiaTools S.L. · Valencia',
      period: 'Nov 2025 — Feb 2026',
      text: 'Aplicación web completa de fichajes con Next.js, React, Firebase y TypeScript: base de datos, autenticación e interfaces responsive.',
    },
    {
      title: 'Prácticas de Desarrollo (DAM)',
      place: 'K2asoft · Valencia',
      period: 'Mar 2025 — Jun 2025',
      text: 'Desarrollo con Java y tecnologías web: diseño de interfaces, funcionalidades backend y pruebas.',
    },
    { title: 'Prácticas de Sistemas y Redes', place: 'K2asoft · Valencia', period: 'Mar 2024 — Jun 2024', text: 'Mantenimiento de sistemas y redes.' },
  ],
  education: [
    {
      title: 'Máster en Inteligencia Artificial',
      place: 'Big School · Online',
      period: 'Ago 2026 — Ene 2027 · en curso',
      text: 'Formación especializada en inteligencia artificial para ampliar mi perfil como desarrollador.',
    },
    {
      title: 'CFGS Desarrollo de Aplicaciones Multiplataforma',
      place: 'Ceac · Valencia',
      period: '2024 — 2026',
      text: 'TFG: CVN Alertas, sistema de alertas ciudadanas para la Comunidad Valenciana.',
    },
    { title: 'CFGM Sistemas Microinformáticos y Redes', place: 'Progresa · Valencia', period: 'Sep 2022 — Jun 2024', text: 'Informática, sistemas operativos y redes.' },
    { title: 'Idiomas', place: 'Castellano nativo · Inglés B1 (Trinity College London)', period: '2024', text: 'Certificación oficial de nivel intermedio en inglés.' },
  ],
  contact: {
    title: 'Escríbeme',
    text: 'Busco mi primer puesto como desarrollador. Lo más rápido es un correo o un mensaje por LinkedIn.',
    form: {
      name: 'Tu nombre',
      email: 'Tu email',
      message: 'Cuéntame en qué puedo ayudarte',
      send: 'Enviar mensaje',
      sent: '¡Listo! Se ha abierto tu correo con el mensaje preparado.',
      hint: 'Al enviar se abre tu aplicación de correo con el mensaje ya escrito.',
      errors: { name: 'Escribe tu nombre', email: 'Escribe un email válido', message: 'Escribe un mensaje' },
    },
    subject: 'Contacto desde tu portfolio',
  },
  footer: 'Hecho con Expo, React Native y TypeScript',
}

// ---------- English ----------
const en: Content = {
  profile: {
    role: 'Cross-Platform Application Developer',
    availability: 'Available to start immediately',
    intro:
      'I finished my DAM degree in 2026 after three company internships. I have shipped Taskorit, a task app for Android, iOS and the web, and I am now studying a Master’s in AI. I am looking for my first developer role.',
  },
  nav: [
    { id: 'sobre-mi', label: 'About' },
    { id: 'taskorit', label: 'Taskorit' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'mundo-3d', label: '3D portfolio' },
    { id: 'metodo', label: 'How I work' },
    { id: 'tecnologias', label: 'Skills' },
    { id: 'trayectoria', label: 'Experience' },
    { id: 'contacto', label: 'Contact' },
  ],
  ui: {
    explore3d: 'Explore in 3D',
    portfolio3d: '3D Portfolio',
    enter3d: 'Enter 3D',
    seeProjects: 'See projects',
    downloadCv: 'Download CV',
    writeMe: 'Email me',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
    openMenu: 'Open menu',
    photoAlt: 'Photo of Jorge Calcerrada',
    seeDemo: 'Live demo',
    seeCode: 'View code',
    langSwitch: 'Ver en español',
    decision: 'Key decision',
  },
  hero: { title: ["I'm", 'Jorge.', 'I', 'build', 'mobile', 'and', 'web', 'apps,', 'and', 'ship', 'them.'], accentIndex: 1, breakBefore: 2 },
  stats: [
    { value: '4', label: 'finished projects' },
    { value: '3', label: 'company internships' },
    { value: 'DAM', label: 'degree completed in 2026' },
    { value: 'B1', label: 'English (Trinity)' },
  ],
  about: {
    eyebrow: 'About me',
    title: 'A bit more about me',
    paragraphs: [
      'I got into IT through systems and networking (a vocational degree in SMR), and that is where I found out that what I really enjoy is building things. So I studied Cross-Platform Application Development (DAM), and I have been coding ever since.',
      'During my internships at K2asoft and TiaTools I worked on real projects: from Java and web technologies to a full time-tracking web app built with Next.js and Firebase. At the same time I built my final degree project, CVN Alertas, and my own apps such as Taskorit.',
      'I am now studying a Master’s in Artificial Intelligence and looking for my first developer role, in a team where I can contribute from day one, learn from experienced people and keep growing.',
    ],
    facts: [
      { label: 'Location', value: 'Paiporta, Valencia (Spain)' },
      { label: 'Education', value: 'DAM degree · AI Master (in progress)' },
      { label: 'Looking for', value: 'My first developer role' },
      { label: 'Languages', value: 'Spanish (native) · English B1' },
    ],
  },
  now: {
    title: 'Right now',
    updated: 'Updated November 2026',
    items: [
      { label: 'Studying', value: 'Master’s in Artificial Intelligence (Big School)' },
      { label: 'Latest project', value: 'MenteLoca: science videos made with AI' },
      { label: 'In production', value: 'Taskorit and this portfolio (web and 3D)' },
      { label: 'Looking for', value: 'My first developer role, in Valencia or remote' },
    ],
  },
  world3d: {
    eyebrow: '3D portfolio',
    title: 'You can also walk through this portfolio',
    subtitle: 'I built a 3D version: a small world where you move a character around and find my projects along the way.',
    items: [
      { title: 'Projects on boards', text: 'Each project has its own board, with a screenshot, tech stack and links to the demo and the code.' },
      { title: 'CV and contact', text: 'My room, my CV, GitHub, LinkedIn and email, each in its own spot on the map.' },
      { title: 'Mini-games', text: 'A bowling alley and a football pitch. They serve no purpose, but I had fun building them.' },
    ],
    controls: 'Desktop: WASD or arrow keys to move and E to interact. Mobile: on-screen joystick and buttons.',
    cta: 'Enter the 3D portfolio',
    imageAlt: 'Top view of the 3D portfolio: the central square, the project boards and the links',
  },
  method: {
    eyebrow: 'Process',
    title: 'How I work',
    subtitle: 'I use AI to move faster, but the decisions and the reviews are mine.',
    steps: [
      { title: 'Understand', text: 'What the problem is, who it is for, and what stays out of the first version.' },
      { title: 'Design', text: 'Data and screens first; code after.' },
      { title: 'Code with AI', text: 'Claude and ChatGPT help me write code. I read and understand every change before accepting it.' },
      { title: 'Test', text: 'On the phone and in the browser, with lint, types and an automatic check on every push.' },
      { title: 'Ship', text: 'What I build, I deploy: Taskorit and this portfolio are live, not just on my laptop.' },
    ],
  },
  spotlight: {
    badge: 'New',
    kicker: 'My featured app',
    tagline: 'Your day, organised at a glance.',
    text: 'Tasks, weekly schedule and streaks in a single app. It runs on Android, iOS and the web, installs as a PWA and your data stays on your device.',
    features: ['Smart tasks', 'Weekly schedule', 'Streaks', 'Dark mode', 'No sign-up'],
    cta: 'Try Taskorit for free',
    videoLabel: 'Taskorit promo video',
  },
  projectsSection: {
    eyebrow: 'Projects',
    title: 'Things I have built',
    subtitle: 'What I did in each one and what I decided myself, without overselling.',
  },
  projects: [
    {
      id: 'taskorit',
      title: 'Taskorit',
      tag: 'Mobile app',
      period: '2026',
      description:
        'An app to organise your day: tasks, weekly schedule and progress in one place. It runs on Android, iOS and the web, and installs on the iPhone as a PWA.',
      highlights: [
        '"Now" card showing the current block of your schedule',
        'Tasks with priority, category and repetition',
        'Streaks, weekly chart and JSON backup',
        'Light/dark mode and data stored only on the device',
      ],
      stack: TECH.taskorit,
      decision:
        'Data is stored only on the device, with no accounts or server. You lose sync, but the app needs no sign-up and keeps nobody’s personal data.',
      demoLabel: 'Try it in the browser',
      ...TASKORIT_MEDIA,
    },
    {
      id: 'qr',
      title: 'QR for restaurants',
      tag: 'SaaS · Side project',
      period: '2026',
      description:
        'B2B SaaS for restaurants: customers scan a QR code on the table, see their bill, split it evenly and pay instantly with Stripe.',
      highlights: [
        'Pay the bill (or your share) with Stripe',
        'Installable PWA and monorepo with npm workspaces',
        'Own API with a local SQLite database',
      ],
      stack: TECH.qr,
      decision:
        '4 and 5-star reviews go to Google and 1 to 3-star ones to an internal form, so the restaurant hears about complaints before they are published.',
      repo: REPOS.qr,
      note: 'Not deployed yet: runs locally (guide in the README)',
    },
    {
      id: 'menteloca',
      title: 'MenteLoca',
      tag: 'YouTube channel · Generative AI',
      period: '2026',
      description:
        'Science, tech and curiosities channel produced with a generative-AI workflow I built myself: from topic to published video.',
      highlights: [
        'Scripts with ChatGPT and Claude, from my own prompts plus fact-checking',
        'Narration with ElevenLabs synthetic voice',
        'Illustrations and thumbnails generated with ChatGPT (DALL·E)',
        'Editing assisted by Claude; 35+ videos published',
      ],
      stack: TECH.menteloca,
      demo: YOUTUBE,
      demoLabel: 'Watch the channel',
    },
    {
      id: 'cvn',
      title: 'CVN Alertas',
      tag: 'Final degree project',
      period: '2025 — 2026',
      description:
        'Final degree project that brings together citizen alerts in the Valencian Community, with an interactive map, DANA and weather data, and an admin panel.',
      highlights: ['Real-time map and list of alerts', 'DANA and weather data integration', 'Admin panel with JWT authentication', 'PWA with push notifications'],
      stack: TECH.cvn,
      repo: REPOS.cvn,
    },
    {
      id: 'fichajes',
      title: 'Time-tracking web app',
      tag: 'Internship · TiaTools',
      period: 'Nov 2025 — Feb 2026',
      description: 'Web app to record employees’ working hours: clock in and out, secure authentication and an admin panel.',
      highlights: ['Firebase authentication', 'Real-time clock-in records', 'Admin panel', 'Responsive interface'],
      stack: TECH.fichajes,
      note: 'Private code (company project)',
    },
  ],
  skillsSection: { eyebrow: 'Skills', title: 'What I work with', subtitle: 'What I use day to day and what I am learning.' },
  skills: [
    {
      group: 'Programming',
      items: ['TypeScript', 'JavaScript', 'Java', 'HTML', 'Advanced CSS', 'Python (basic)', 'pandas', 'React', 'React Native', 'Next.js', 'Node.js', 'Express'],
    },
    { group: 'Data & backend', items: ['MySQL', 'SQL (JOINs, aggregations)', 'Firebase', 'REST APIs', 'JWT', 'Palantir Foundry (self-taught)'] },
    { group: 'Tools & systems', items: ['Git', 'GitHub', 'Visual Studio', 'Expo', 'Vite', 'Windows', 'Linux', 'Local networks'] },
    { group: 'Design & management', items: ['UX/UI design', 'Agile methodologies', 'Trello', 'Asana', 'WordPress', 'Elementor', 'Divi', 'Oxygen'] },
    {
      group: 'Artificial intelligence',
      items: [
        'Generative AI and LLMs',
        'Prompt engineering',
        'RAG (retrieval-augmented generation)',
        'AI agents',
        'MCP (Model Context Protocol)',
        'Ollama and local models',
        'Data to train and evaluate models',
        'Palantir AIP',
        'AI assistants for development',
      ],
    },
  ],
  journeySection: { eyebrow: 'Experience', title: 'Experience and education', experience: 'Experience', education: 'Education' },
  experience: [
    {
      title: 'Software Development Intern (DAM)',
      place: 'TiaTools S.L. · Valencia',
      period: 'Nov 2025 — Feb 2026',
      text: 'Full time-tracking web app with Next.js, React, Firebase and TypeScript: database, authentication and responsive interfaces.',
    },
    {
      title: 'Software Development Intern (DAM)',
      place: 'K2asoft · Valencia',
      period: 'Mar 2025 — Jun 2025',
      text: 'Development with Java and web technologies: interface design, backend features and testing.',
    },
    { title: 'Systems and Networks Intern', place: 'K2asoft · Valencia', period: 'Mar 2024 — Jun 2024', text: 'Systems and network maintenance.' },
  ],
  education: [
    {
      title: 'Master’s in Artificial Intelligence',
      place: 'Big School · Online',
      period: 'Aug 2026 — Jan 2027 · in progress',
      text: 'Specialised training in artificial intelligence to broaden my profile as a developer.',
    },
    {
      title: 'Higher Degree in Cross-Platform Application Development (DAM)',
      place: 'Ceac · Valencia',
      period: '2024 — 2026',
      text: 'Final project: CVN Alertas, a citizen alert system for the Valencian Community.',
    },
    { title: 'Vocational Degree in Microcomputer Systems and Networks', place: 'Progresa · Valencia', period: 'Sep 2022 — Jun 2024', text: 'IT, operating systems and networking.' },
    { title: 'Languages', place: 'Spanish (native) · English B1 (Trinity College London)', period: '2024', text: 'Official intermediate-level English certificate.' },
  ],
  contact: {
    title: 'Get in touch',
    text: 'I am looking for my first developer role. The quickest way is an email or a LinkedIn message.',
    form: {
      name: 'Your name',
      email: 'Your email',
      message: 'Tell me how I can help',
      send: 'Send message',
      sent: 'Done! Your email app has opened with the message ready to send.',
      hint: 'Sending opens your email app with the message already written.',
      errors: { name: 'Please enter your name', email: 'Please enter a valid email', message: 'Please write a message' },
    },
    subject: 'Message from your portfolio',
  },
  footer: 'Built with Expo, React Native and TypeScript',
}

export const content: Record<Lang, Content> = { es, en }
