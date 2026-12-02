import { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Platform, ScrollView, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Method } from './components/Method'
import { World3D } from './components/World3D'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Spotlight } from './components/Spotlight'
import { ReadyContext } from './anim'
import { hidePreloader } from './preloader'
import { LangProvider } from './i18n'
import { ThemeProvider, useTheme } from './theme'

const HEADER_HEIGHT = 64

function Portfolio() {
  const { colors, mode } = useTheme()
  const scroll = useRef<ScrollView>(null)
  const offsets = useRef<Record<string, number>>({})
  const [active, setActive] = useState('')
  const [progress] = useState(() => new Animated.Value(0))
  const size = useRef({ content: 1, view: 1 })

  const onSectionLayout = useCallback((id: string, e: LayoutChangeEvent) => {
    offsets.current[id] = e.nativeEvent.layout.y
  }, [])

  const navigate = useCallback((id: string) => {
    const y = id === 'inicio' ? 0 : (offsets.current[id] ?? 0) - HEADER_HEIGHT + 8
    scroll.current?.scrollTo({ y: Math.max(0, y), animated: true })
  }, [])

  // Enlaces directos a una sección (p. ej. /#proyectos desde el portafolio 3D): se espera a que esa sección tenga posición
  useEffect(() => {
    if (Platform.OS !== 'web') return
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return
    let tries = 0
    const timer = setInterval(() => {
      tries++
      if (offsets.current[id] !== undefined) {
        clearInterval(timer)
        setTimeout(() => navigate(id), 150)
      } else if (tries > 100) clearInterval(timer)
    }, 100)
    return () => clearInterval(timer)
  }, [navigate])

  // La sección activa es la última cuyo inicio ya ha pasado por debajo de la cabecera
  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const max = Math.max(1, size.current.content - size.current.view)
    progress.setValue(Math.min(1, e.nativeEvent.contentOffset.y / max))
    const y = e.nativeEvent.contentOffset.y + HEADER_HEIGHT + 120
    let current = ''
    for (const [id, top] of Object.entries(offsets.current)) {
      if (top <= y && (current === '' || top > offsets.current[current])) current = id
    }
    setActive((prev) => (prev === current ? prev : current))
  }, [progress])

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <ScrollView ref={scroll} onScroll={onScroll} scrollEventThrottle={16}
        onContentSizeChange={(_, h) => (size.current.content = h)}
        onLayout={(e) => (size.current.view = e.nativeEvent.layout.height)}
      >
        <Hero onNavigate={navigate} />
        <About onLayout={onSectionLayout} />
        <Spotlight onLayout={onSectionLayout} />
        <Projects onLayout={onSectionLayout} />
        <World3D onLayout={onSectionLayout} />
        <Method onLayout={onSectionLayout} />
        <Skills onLayout={onSectionLayout} />
        <Journey onLayout={onSectionLayout} />
        <Contact onLayout={onSectionLayout} />
      </ScrollView>
      <Header active={active} onNavigate={navigate} />
      <Animated.View
        pointerEvents="none"
        style={{ position: "absolute", top: 0, left: 0, height: 3, zIndex: 30, backgroundColor: colors.accent, width: progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) }}
      />
    </View>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  // Las fuentes ya no bloquean el primer pintado (font-display: swap): se retira la pantalla de carga al montar
  useEffect(() => {
    void hidePreloader().then(() => setReady(true))
  }, [])

  return (
    <ThemeProvider>
      <LangProvider>
        <ReadyContext.Provider value={ready}>
          <Portfolio />
        </ReadyContext.Provider>
      </LangProvider>
    </ThemeProvider>
  )
}
