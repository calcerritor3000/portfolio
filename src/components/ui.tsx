import { useState, type ReactNode } from 'react'
import {
  Animated,
  Easing,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native'
import { Reveal } from '../anim'
import { track } from '../analytics'
import { font, fontWeight, MAX_WIDTH, useLayout, useTheme } from '../theme'

export { Reveal }

type Weight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold'

interface TxtProps extends TextProps {
  size?: number
  weight?: Weight
  muted?: boolean
  color?: string
  style?: StyleProp<TextStyle>
}

/** Texto con la tipografía y los colores del tema. */
export function Txt({ size = 16, weight = 'regular', muted, color, style, ...rest }: TxtProps) {
  const { colors } = useTheme()
  return (
    <Text
      {...rest}
      style={[
        { fontFamily: font[weight], fontWeight: fontWeight[weight], fontSize: size, lineHeight: size * 1.55, color: color ?? (muted ? colors.muted : colors.text) },
        style,
      ]}
    />
  )
}

/** Nombre legible del enlace para las estadísticas (cv, email, linkedin, github/repo...). */
function linkName(url: string) {
  if (url.startsWith('mailto:')) return 'email'
  if (url.includes('.pdf')) return 'cv'
  if (url.includes('linkedin.com')) return 'linkedin'
  try {
    const u = new URL(url)
    return (u.hostname.replace('www.', '') + u.pathname).replace(/\/$/, '')
  } catch {
    return url
  }
}

/**
 * Abre un enlace externo. En web usa `window.open` con `noopener,noreferrer`
 * para que la página abierta no pueda acceder a `window.opener` (reverse tabnabbing).
 */
export function openUrl(url: string) {
  track(`clic: ${linkName(url)}`)
  if (Platform.OS === 'web') {
    // mailto: se abre en la misma pestaña (con _blank dejaría una pestaña vacía)
    if (url.startsWith('mailto:')) window.location.href = url
    else {
      // Sin 'noopener' en las opciones para poder detectar si el navegador bloquea la ventana;
      // se corta window.opener a mano. Si se bloquea, se abre en la misma pestaña.
      const w = window.open(url, '_blank')
      if (w) w.opener = null
      else window.location.href = url
    }
    return
  }
  void Linking.openURL(url)
}

/** Abre el portafolio 3D (otra app, publicada en /3d/ del mismo dominio) en la misma pestaña. */
export const PORTFOLIO_3D_URL = '/3d/'
export function open3D() {
  track('clic: portafolio-3d')
  if (Platform.OS === 'web') window.location.href = PORTFOLIO_3D_URL
  else void Linking.openURL('https://jorge-calcerrada.expo.app' + PORTFOLIO_3D_URL)
}

/** Contenedor centrado con ancho máximo y márgenes laterales. */
export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { isMobile } = useLayout()
  return (
    <View style={[{ width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center', paddingHorizontal: isMobile ? 16 : 28 }, style]}>
      {children}
    </View>
  )
}

interface ButtonProps {
  label: string
  onPress: () => void
  variant?: 'primary' | 'default' | 'light' | 'ghost' | 'text'
  small?: boolean
  icon?: ReactNode
}

export function Button({ label, onPress, variant = 'default', small, icon }: ButtonProps) {
  const { colors } = useTheme()
  const padding = small ? { paddingVertical: 8, paddingHorizontal: 16 } : { paddingVertical: 12, paddingHorizontal: 22 }
  const textColor = variant === 'primary' ? colors.onAccent : variant === 'light' ? '#1c1b17' : variant === 'ghost' ? '#fff' : colors.text

  const content = (
    <View style={[styles.btnInner, padding]}>
      {icon}
      <Txt
        size={small ? 14 : 15}
        weight="semibold"
        color={textColor}
        style={[{ flexShrink: 1 }, variant === 'text' && { textDecorationLine: 'underline', textDecorationColor: colors.border }]}
      >
        {label}
      </Txt>
    </View>
  )

  return (
    <Pressable
      accessibilityRole="link"
      onPress={onPress}
      style={({ hovered, pressed }: { hovered?: boolean; pressed: boolean }) => [
        styles.btn,
        variant === 'default' && { backgroundColor: colors.surface, borderColor: hovered ? colors.accent : colors.border },
        variant === 'light' && { backgroundColor: '#fff', borderColor: '#fff' },
        variant === 'ghost' && { backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.3)' },
        variant === 'primary' && { backgroundColor: colors.accent, borderColor: colors.accent },
        variant === 'text' && { borderColor: 'transparent', backgroundColor: hovered ? colors.surface2 : 'transparent' },
        { opacity: pressed ? 0.85 : 1, transform: [{ translateY: hovered ? -2 : 0 }] },
      ]}
    >
      {content}
    </Pressable>
  )
}

export function Chip({ label, accent }: { label: string; accent?: boolean }) {
  const { colors } = useTheme()
  return (
    <View
      style={[
        styles.chip,
        { backgroundColor: accent ? colors.accentSoft : colors.surface2, borderColor: accent ? 'transparent' : colors.border },
      ]}
    >
      <Txt size={12.5} weight={accent ? 'bold' : 'medium'} color={accent ? colors.accent : colors.text} style={{ lineHeight: 18 }}>
        {label}
      </Txt>
    </View>
  )
}

const APressable = Animated.createAnimatedComponent(Pressable)

/** Tarjeta que se eleva suavemente al pasar el ratón por encima. */
export function Card({ children, style, lift = 3 }: { children: ReactNode; style?: StyleProp<ViewStyle>; lift?: number }) {
  const { colors } = useTheme()
  const [v] = useState(() => new Animated.Value(0))
  const to = (toValue: number) => Animated.timing(v, { toValue, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start()
  return (
    <APressable
      accessible={false}
      focusable={false}
      onHoverIn={() => to(1)}
      onHoverOut={() => to(0)}
      style={[
        styles.card,
        { backgroundColor: colors.surface, shadowColor: colors.shadow },
        {
          borderColor: v.interpolate({ inputRange: [0, 1], outputRange: [colors.border, colors.accent] }),
          transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -lift] }) }],
        },
        style,
      ]}
    >
      {children}
    </APressable>
  )
}

interface SectionProps {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  children: ReactNode
  onLayout: (id: string, e: LayoutChangeEvent) => void
}

export function Section({ id, eyebrow, title, subtitle, children, onLayout }: SectionProps) {
  const { colors } = useTheme()
  const { isMobile } = useLayout()
  return (
    <View onLayout={(e) => onLayout(id, e)}>
      <Container style={{ paddingTop: isMobile ? 56 : 80 }}>
        <Reveal>
          <Txt size={14} weight="semibold" color={colors.accent} style={{ fontFamily: font.mono, marginBottom: 8 }}>
            {'// ' + eyebrow.toLowerCase()}
          </Txt>
          <Txt size={isMobile ? 28 : 40} weight="extrabold" style={{ lineHeight: isMobile ? 34 : 46, letterSpacing: -1 }}>
            {title}
          </Txt>
          {subtitle && (
            <Txt muted style={{ marginTop: 8, maxWidth: 560 }}>
              {subtitle}
            </Txt>
          )}
        </Reveal>
        <View style={{ marginTop: 32 }}>{children}</View>
      </Container>
    </View>
  )
}

const styles = StyleSheet.create({
  btn: { borderRadius: 12, borderWidth: 1, maxWidth: '100%' },
  btnInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  chip: { paddingVertical: 3, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1 },
  card: {
    borderWidth: 1,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    overflow: 'hidden',
  },
})
