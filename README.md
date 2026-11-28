# Portfolio · Jorge Calcerrada 👨‍💻

[![CI](https://github.com/calcerritor3000/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/calcerritor3000/portfolio/actions/workflows/ci.yml)

Mi web personal: quién soy, qué proyectos he hecho y cómo contactarme.
Es una página de una sola vista, **responsive**, **bilingüe (ES/EN)** y con **modo oscuro**, hecha con **Expo (React Native para web) + TypeScript**
y publicada gratis con **EAS Hosting**.

👉 **[Ver el portfolio](https://jorge-calcerrada.expo.app/)**, sin instalar nada.
📱 Demo de mi app *Taskorit*: https://gestor-tareas.expo.app/

<p align="center">
  <img src="docs/screenshots/escritorio.jpg" width="640" alt="Portfolio en escritorio" />
</p>

<p align="center">
  <img src="docs/screenshots/movil.jpg" width="220" alt="Portfolio en móvil" />
  <img src="docs/screenshots/oscuro.jpg" width="420" alt="Sección de Taskorit en modo oscuro" />
</p>

## ✨ Funcionalidades

- **Presentación**: hero con foto, tarjeta de código y cifras clave. Un único botón principal (*Ver proyectos*); el 3D y el CV quedan como acciones secundarias.
- **Sobre mí**: quién soy, qué busco y datos rápidos (ubicación, formación, idiomas).
- **Español e inglés**: botón ES/EN en la cabecera; detecta el idioma del navegador y recuerda la elección.
- **Portafolio 3D**: botón "🧊 Explorar en 3D" (en el inicio, la cabecera y el menú móvil) que abre mi [portafolio 3D](https://github.com/calcerritor3000/portafolio-3d) explorable, publicado en [/3d/](https://jorge-calcerrada.expo.app/3d/). En su plaza, un **holograma** sobre la fuente reproduce el anuncio de Taskorit. Desde la carga del 3D hay un acceso directo *"Ver mis proyectos sin 3D"* que abre esta web en [#proyectos](https://jorge-calcerrada.expo.app/#proyectos).
- **Sección Taskorit**: bloque publicitario de mi app con su anuncio en vídeo (comprimido a ~1,9 MB, con portada) dentro de un marco de móvil, y llamada a la acción para probarla.
- **Proyectos**: tarjetas con descripción, puntos clave, tecnologías y enlaces a código y demo.
  El proyecto destacado (*Taskorit*) ocupa todo el ancho y se muestra en dos móviles: una captura y el anuncio en vídeo.
- **Tecnologías** agrupadas por tipo.
- **Trayectoria**: experiencia y formación en forma de línea de tiempo.
- **Contacto** con formulario (valida los campos y abre tu correo con el mensaje ya escrito, sin servidor) y enlaces a email, LinkedIn y GitHub.
- **Vista previa al compartir**: imagen Open Graph (1200×630) para LinkedIn, WhatsApp, X…
- **Modo claro y oscuro**: sigue la preferencia del sistema y recuerda la elección del usuario.
- **Responsive** de móvil a escritorio, con menú hamburguesa y sin scroll horizontal.
- **Pantalla de carga** con una J que se dibuja, inyectada en el HTML para verse al instante, antes de que arranque la app.
- **Animaciones propias y contenidas**: título palabra a palabra, código que se escribe línea a línea, contadores, aparición al hacer scroll y barra de progreso. Se desactivan con `prefers-reduced-motion`.
- **Navegación** que resalta la sección visible y enlaces directos a cada sección (`/#proyectos`, `/#contacto`…).

<p align="center">
  <img src="docs/screenshots/sobre-mi.jpg" width="420" alt="Sección Sobre mí" />
  <img src="docs/screenshots/holograma-3d.jpg" width="420" alt="Holograma de Taskorit en el portafolio 3D" />
</p>

## ⚡ Rendimiento (Lighthouse)

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|:-:|:-:|:-:|:-:|
| Escritorio | 99 | 100 | 96 | 100 |
| Móvil (simulado lento) | ~77 | 100 | 96 | 100 |

Peso inicial de la página: **~420 KB** (fuentes Inter en WOFF2 autoalojadas, foto optimizada y vídeo que solo se descarga al acercarse).

## 🛠️ Tecnologías

| | |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 57 · React Native 0.86 · React 19 |
| Lenguaje | TypeScript (modo estricto) |
| Web | react-native-web, exportación estática con `expo export` |
| Estilos | `StyleSheet` y tema propio (sin librerías de UI) |
| Extras | expo-linear-gradient, react-native-svg, Inter (Google Fonts) |
| Calidad | ESLint (eslint-config-expo) + `tsc --noEmit` |
| Despliegue | EAS Hosting → `*.expo.app` |

## 🧩 Decisiones técnicas

- **Contenido separado del diseño**: todos los textos, en español e inglés, viven en `src/data/content.ts`.
  Añadir un proyecto nuevo es añadir un objeto a una lista, sin tocar componentes. `src/i18n.tsx` elige el idioma.
- **Mismo stack que mis apps**: el portfolio usa Expo y React Native, igual que *Taskorit*, así que el mismo código de interfaz podría reutilizarse en móvil.
- **Identidad visual propia**: fondo cálido tipo papel, tinta casi negra y un único color de acento (terracota), sin degradados, brillos ni sombras grandes. El texto secundario supera un contraste de 7:1 en los dos modos. Un `ThemeProvider` con paletas clara y oscura sigue al sistema y recuerda la elección en `localStorage`.
- **Iconos SVG propios** con `react-native-svg`, para no cargar librerías de iconos.
- **Animaciones sin librerías**: todo con `Animated` de React Native y `IntersectionObserver`, reunido en `src/anim.tsx`. Respeta `prefers-reduced-motion`.
- **Pantalla de carga en el HTML**: como en web la app tarda en arrancar, un script posterior a `expo export` mete en `index.html` una J animada en CSS puro, así se ve desde el primer instante.
- **Rendimiento**: fuentes WOFF2 con `font-display: swap` (no bloquean el primer pintado), vídeo cargado bajo demanda con `IntersectionObserver`, imágenes redimensionadas, `robots.txt` y `sitemap.xml`.
- **Seguridad**: los enlaces externos se abren sin `window.opener`; la página declara una *Content Security Policy* estricta (solo recursos propios, sin scripts en línea) y `Referrer-Policy`, y EAS Hosting sirve HSTS.
- **Estadísticas sin cookies** (opcional): GoatCounter registra visitas y clics (CV, LinkedIn, demos, 3D, idioma, formulario). Se activa poniendo el código de la cuenta en `analytics.json`.
- **Integración continua**: GitHub Actions pasa lint, tipos y build en cada push.
- **Despliegue con un comando**: `npm run deploy` exporta la web y la publica con EAS Hosting.

## 📁 Estructura

```
├── docs/screenshots/              # Capturas para este README
├── assets/                        # Favicon PNG e imágenes de proyectos
├── public/                        # Favicon SVG, CV en PDF, anuncio de Taskorit (mp4 + portada), imagen para compartir
│   └── 3d/                        # Build del Portafolio 3D (se genera con npm run sync:3d)
├── analytics.json                 # Código de GoatCounter (vacío = estadísticas desactivadas)
├── scripts/inject-preloader.js    # Pantalla de carga, fuentes, metadatos para compartir
├── scripts/inject-analytics.js    # Contador de visitas (si hay código en analytics.json)
└── src/
    ├── components/                # Header, Hero, About, Spotlight, Projects, Skills, Journey, Contact, ui…
    ├── data/content.ts            # Todos los textos y datos, en español e inglés
    ├── i18n.tsx                   # Idioma actual (ES/EN) y cambio de idioma
    ├── anim.tsx                   # Sistema de animaciones: Appear, Reveal, Float, CountUp…
    ├── preloader.ts               # Retira la pantalla de carga
    ├── theme.tsx                  # Paletas, modo claro/oscuro y tamaños de pantalla
    └── App.tsx                    # Composición de la página y navegación
```

## 🚀 Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org) 20 o superior.

```bash
git clone https://github.com/calcerritor3000/portfolio.git
cd portfolio
npm install
npm start            # abre la web en http://localhost:8081
```

Otros comandos:

```bash
npm run lint         # ESLint
npm run typecheck    # comprobación de tipos
npm run build        # exporta la web a dist/ e inyecta la pantalla de carga
npm run sync:3d      # recompila el Portafolio 3D (carpeta hermana) y lo copia a public/3d
npm run deploy       # exporta y publica en EAS Hosting (requiere npx eas-cli login)
```

## 📄 Licencia

[MIT](LICENSE) © calcerritor3000
