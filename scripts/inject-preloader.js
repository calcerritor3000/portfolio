/**
 * Después de `expo export`, inserta en dist/index.html la pantalla de carga (una J que se dibuja),
 * el favicon en SVG y las etiquetas para compartir el enlace. Así la pantalla de carga aparece al instante,
 * antes de que se descargue y arranque el JavaScript de la app.
 */
const fs = require('fs')
const path = require('path')

const file = path.join(__dirname, '..', 'dist', 'index.html')
let html = fs.readFileSync(file, 'utf8')

if (html.includes('id="preloader"')) {
  console.log('La pantalla de carga ya estaba inyectada.')
  process.exit(0)
}

const SITE = 'https://jorge-calcerrada.expo.app'
// Política de seguridad de contenido: solo recursos propios (+ el contador sin cookies de GoatCounter).
// 'unsafe-inline' en estilos es necesario porque react-native-web genera los estilos en línea.
const CSP = [
  "default-src 'self'",
  "script-src 'self' https://gc.zgo.at",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.goatcounter.com",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://*.goatcounter.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ')
const J_PATH = 'M26 15H46M41 15V37C41 47 35.5 52 28 52C21.5 52 17.5 48.5 16 43'

const head = `
    <meta http-equiv="Content-Security-Policy" content="${CSP}" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:title" content="Jorge Calcerrada · Desarrollador" />
    <meta property="og:description" content="Proyectos, tecnologías y trayectoria de Jorge Calcerrada, desarrollador de aplicaciones multiplataforma." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE}/" />
    <meta property="og:image" content="${SITE}/og-jorge-calcerrada.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Jorge Calcerrada · Desarrollador de Aplicaciones Multiplataforma" />
    <meta property="og:locale" content="es_ES" />
    <meta property="og:locale:alternate" content="en_GB" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Jorge Calcerrada · Desarrollador" />
    <meta name="twitter:description" content="Proyectos, tecnologías y trayectoria de Jorge Calcerrada, desarrollador de aplicaciones multiplataforma." />
    <meta name="twitter:image" content="${SITE}/og-jorge-calcerrada.jpg" />
    <link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/inter-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin />
    <style>
      @font-face{font-family:Inter;font-style:normal;font-weight:400;font-display:swap;src:url(/fonts/inter-latin-400-normal.woff2) format('woff2')}
      @font-face{font-family:Inter;font-style:normal;font-weight:500;font-display:swap;src:url(/fonts/inter-latin-500-normal.woff2) format('woff2')}
      @font-face{font-family:Inter;font-style:normal;font-weight:600;font-display:swap;src:url(/fonts/inter-latin-600-normal.woff2) format('woff2')}
      @font-face{font-family:Inter;font-style:normal;font-weight:700;font-display:swap;src:url(/fonts/inter-latin-700-normal.woff2) format('woff2')}
      @font-face{font-family:Inter;font-style:normal;font-weight:800;font-display:swap;src:url(/fonts/inter-latin-800-normal.woff2) format('woff2')}
      #preloader{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:#131311;color:#f3f0e8;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;overflow:hidden;transition:opacity .7s ease,transform .9s cubic-bezier(.76,0,.24,1),visibility .9s}
      #preloader.is-hiding{opacity:0;transform:translateY(-6%) scale(1.04);visibility:hidden;pointer-events:none}
      #preloader .pl-mark{position:relative;width:132px;height:132px;display:grid;place-items:center}
      #preloader .pl-ring{position:absolute;inset:0;border-radius:24px;border:1px solid #34322c;background:#1b1a17;animation:pl-ring .7s cubic-bezier(.2,.8,.2,1) both}
      #preloader svg{position:relative;width:78px;height:78px;overflow:visible}
      #preloader .pl-j{stroke-dasharray:1;stroke-dashoffset:1;animation:pl-draw .95s cubic-bezier(.65,0,.35,1) .15s forwards}
      #preloader .pl-name{font-size:13px;font-weight:600;letter-spacing:.42em;text-transform:uppercase;color:#c2bdb0;opacity:0;animation:pl-fade .6s ease .5s forwards;padding-left:.42em}
      #preloader .pl-bar{width:160px;height:3px;border-radius:3px;background:#34322c;overflow:hidden;opacity:0;animation:pl-fade .5s ease .45s forwards}
      #preloader .pl-bar i{display:block;height:100%;width:40%;border-radius:3px;background:#ff8a4c;animation:pl-slide 1.15s cubic-bezier(.6,0,.4,1) infinite}
      @keyframes pl-draw{to{stroke-dashoffset:0}}
      @keyframes pl-fade{to{opacity:1}}
      @keyframes pl-ring{from{opacity:0;transform:scale(.7) rotate(-12deg)}to{opacity:1;transform:none}}
      @keyframes pl-slide{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}
      @media (prefers-reduced-motion:reduce){#preloader *{animation-duration:.01s!important;animation-iteration-count:1!important}}
    </style>
`

const body = `
    <div id="preloader" role="status" aria-label="Cargando">
      <div class="pl-mark">
        <div class="pl-ring"></div>
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path class="pl-j" pathLength="1" d="${J_PATH}" stroke="#ff8a4c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="pl-name">Jorge Calcerrada</div>
      <div class="pl-bar"><i></i></div>
    </div>
`

html = html.replace('</head>', `${head}  </head>`).replace(/<body[^>]*>/, (m) => `${m}${body}`)
fs.writeFileSync(file, html)
console.log('Pantalla de carga y favicon inyectados en dist/index.html')
