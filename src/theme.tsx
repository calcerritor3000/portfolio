import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { Platform, useColorScheme, useWindowDimensions } from 'react-native'

export interface Palette {
  bg: string
  surface: string
  surface2: string
  text: string
  muted: string
  border: string
  accent: string
  /** Texto sobre un fondo de color acento (botón principal) */
  onAccent: string
  accent2: string
  accentSoft: string
  success: string
  shadow: string
}

// Identidad propia: fondo cálido tipo papel, tinta casi negra y un único acento terracota.
// Sin degradados ni brillos; el contraste del texto secundario supera 7:1 en ambos modos.
const light: Palette = {
  bg: '#f6f4ef',
  surface: '#ffffff',
  surface2: '#eeebe3',
  text: '#1c1b17',
  muted: '#46443d',
  border: '#dcd8cc',
  accent: '#c2410c',
  onAccent: '#ffffff',
  accent2: '#9a3412',
  accentSoft: '#fbe6d9',
  success: '#15803d',
  shadow: 'rgba(28, 27, 23, 0.07)',
}

const dark: Palette = {
  bg: '#131311',
  surface: '#1b1a17',
  surface2: '#24231f',
  text: '#f3f0e8',
  muted: '#c2bdb0',
  border: '#34322c',
  accent: '#ff8a4c',
  onAccent: '#131311',
  accent2: '#fdba74',
  accentSoft: '#3a2418',
  success: '#4ade80',
  shadow: 'rgba(0, 0, 0, 0.3)',
}

export type Mode = 'light' | 'dark'

const STORAGE_KEY = 'theme'

function savedMode(): Mode | null {
  if (Platform.OS !== 'web') return null
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

interface ThemeValue {
  mode: Mode
  colors: Palette
  toggle: () => void
}

const ThemeContext = createContext<ThemeValue | null>(null)

/** Tema claro/oscuro: respeta el del sistema y recuerda la elección del usuario. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme()
  const [chosen, setChosen] = useState<Mode | null>(savedMode)
  const mode: Mode = chosen ?? (system === 'light' ? 'light' : 'dark')

  const toggle = useCallback(() => {
    const next: Mode = mode === 'dark' ? 'light' : 'dark'
    setChosen(next)
    if (Platform.OS === 'web') {
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // localStorage puede no estar disponible (modo privado)
      }
    }
  }, [mode])

  const value = useMemo(() => ({ mode, colors: mode === 'dark' ? dark : light, toggle }), [mode, toggle])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return ctx
}

/** Tamaño de pantalla: móvil, tablet o escritorio. */
export function useLayout() {
  const { width } = useWindowDimensions()
  return { width, isMobile: width < 720, isDesktop: width >= 900 }
}

// Inter en WOFF2 servida desde /fonts (ver scripts/inject-preloader.js): ~120 KB en total y con font-display: swap,
// así el texto se pinta al instante con la fuente del sistema y cambia a Inter en cuanto llega.
const INTER = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
export const fontWeight = { regular: '400', medium: '500', semibold: '600', bold: '700', extrabold: '800' } as const

export const font = {
  regular: INTER,
  medium: INTER,
  semibold: INTER,
  bold: INTER,
  extrabold: INTER,
  mono: Platform.select({ web: "ui-monospace, 'Cascadia Code', Consolas, monospace", default: 'monospace' }),
}

export const MAX_WIDTH = 1120
