import { createElement, useEffect, useRef, useState } from 'react'
import { Platform, StyleSheet, View, type LayoutChangeEvent } from 'react-native'
import { Pop, Reveal } from '../anim'
import { ArrowIcon, GitHubIcon } from './Icons'
import { Button, Chip, Container, openUrl, Txt } from './ui'
import { useLang } from '../i18n'
import { useLayout, useTheme } from '../theme'

/**
 * Vídeo HTML nativo (en web react-native-web renderiza elementos del DOM tal cual).
 * El anuncio no tiene audio, así que va siempre silenciado y en bucle, con portada mientras carga.
 */
export function PromoVideo({ src, poster, label, width }: { src: string; poster?: string; label: string; width: number }) {
  // El vídeo (1,9 MB) solo se descarga cuando está a punto de verse: hasta entonces se muestra la portada
  const box = useRef<View>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = box.current as unknown as Element | null
    if (Platform.OS !== 'web' || !el || typeof IntersectionObserver === 'undefined') {
      setNear(true)
      return
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setNear(true)
        io.disconnect()
      }
    }, { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (Platform.OS !== 'web') return null
  return (
    <View ref={box} style={[styles.phone, { width, height: (width * 16) / 9 }]}>
      {createElement('video', {
        src: near ? src : undefined,
        poster,
        autoPlay: true,
        muted: true,
        loop: true,
        playsInline: true,
        preload: near ? 'auto' : 'none',
        'aria-label': label,
        style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', backgroundColor: '#000' },
      })}
    </View>
  )
}

export function Spotlight({ onLayout }: { onLayout: (id: string, e: LayoutChangeEvent) => void }) {
  const { colors } = useTheme()
  const { t } = useLang()
  const { isDesktop, isMobile } = useLayout()
  const taskorit = t.projects.find((p) => p.id === 'taskorit')
  if (!taskorit?.video) return null
  const s = t.spotlight

  return (
    <View onLayout={(e) => onLayout('taskorit', e)}>
      <Container style={{ paddingTop: isMobile ? 56 : 80 }}>
        <Reveal dir="scale">
          <View
            style={[styles.box, { borderColor: colors.border }, { flexDirection: isDesktop ? 'row' : 'column', padding: isMobile ? 20 : 40 }]}
          >
            <View style={{ flex: isDesktop ? 1 : undefined, justifyContent: 'center', gap: 14 }}>
              <View style={styles.badges}>
                <Chip label={s.badge} accent />
                <Txt size={13} color="rgba(255,255,255,0.7)">
                  {s.kicker}
                </Txt>
              </View>
              <Txt size={isMobile ? 40 : 58} weight="extrabold" color="#fff" style={{ letterSpacing: -2, lineHeight: isMobile ? 46 : 62 }}>
                Taskorit
              </Txt>
              <Txt size={isMobile ? 19 : 22} weight="semibold" color="#ffb38a" style={{ lineHeight: isMobile ? 26 : 30 }}>
                {s.tagline}
              </Txt>
              <Txt color="rgba(255,255,255,0.8)" style={{ maxWidth: 480 }}>
                {s.text}
              </Txt>
              <View style={styles.chips}>
                {s.features.map((f, i) => (
                  <Pop key={f} index={i}>
                    <View style={styles.feature}>
                      <Txt size={13} weight="medium" color="#fff" style={{ lineHeight: 18 }}>
                        {f}
                      </Txt>
                    </View>
                  </Pop>
                ))}
              </View>
              <View style={styles.actions}>
                {taskorit.demo && (
                  <Button variant="primary" label={s.cta} icon={<ArrowIcon color={colors.onAccent} />} onPress={() => openUrl(taskorit.demo!)} />
                )}
                {taskorit.repo && (
                  <Button variant="ghost" label={t.ui.seeCode} icon={<GitHubIcon size={18} color="#fff" />} onPress={() => openUrl(taskorit.repo!)} />
                )}
              </View>
            </View>

            <View style={{ flex: isDesktop ? 0.8 : undefined, alignItems: 'center', justifyContent: 'center', marginTop: isDesktop ? 0 : 12 }}>
              <PromoVideo src={taskorit.video} poster={taskorit.poster} label={s.videoLabel} width={isMobile ? 240 : 290} />
            </View>
          </View>
        </Reveal>
      </Container>
    </View>
  )
}

const styles = StyleSheet.create({
  box: { borderRadius: 20, borderWidth: 1, backgroundColor: '#1c1b17', overflow: 'hidden', gap: 40, alignItems: 'stretch' },
  badges: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  feature: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 10 },
  phone: { borderRadius: 34, borderWidth: 7, borderColor: '#0b0b0a', overflow: 'hidden', backgroundColor: '#000' },
})
