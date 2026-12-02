import { Image, Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native'
import { ArrowIcon } from './Icons'
import { Button, Card, Reveal, Section, Txt, open3D } from './ui'
import { useLang } from '../i18n'
import { useLayout, useTheme } from '../theme'

// Sección que presenta el portafolio 3D: qué es, qué hay dentro y cómo se maneja
export function World3D({ onLayout }: { onLayout: (id: string, e: LayoutChangeEvent) => void }) {
  const { t } = useLang()
  const { colors } = useTheme()
  const { isDesktop } = useLayout()
  const w = t.world3d
  return (
    <Section id="mundo-3d" eyebrow={w.eyebrow} title={w.title} subtitle={w.subtitle} onLayout={onLayout}>
      <Reveal>
        <Card style={{ flexDirection: isDesktop ? 'row' : 'column', overflow: 'hidden' }}>
          <Pressable accessibilityRole="link" accessibilityLabel={w.cta} onPress={open3D} style={{ flex: isDesktop ? 1.15 : undefined }}>
            {({ hovered }: { hovered?: boolean; pressed: boolean }) => (
              <Image
                source={{ uri: '/mundo-3d.jpg' }}
                accessibilityLabel={w.imageAlt}
                resizeMode="cover"
                style={[styles.image, { opacity: hovered ? 0.85 : 1, minHeight: isDesktop ? 340 : undefined }]}
              />
            )}
          </Pressable>
          <View style={{ flex: isDesktop ? 1 : undefined, padding: isDesktop ? 32 : 24, gap: 16 }}>
            {w.items.map((it) => (
              <View key={it.title} style={{ gap: 2 }}>
                <Txt size={16} weight="bold">
                  {it.title}
                </Txt>
                <Txt size={14.5} muted style={{ lineHeight: 22 }}>
                  {it.text}
                </Txt>
              </View>
            ))}
            <View style={[styles.controls, { backgroundColor: colors.surface2 }]}>
              <Txt size={13.5} muted style={{ lineHeight: 20 }}>
                {w.controls}
              </Txt>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Button label={w.cta} variant="primary" icon={<ArrowIcon color={colors.onAccent} />} onPress={open3D} />
            </View>
          </View>
        </Card>
      </Reveal>
    </Section>
  )
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%', aspectRatio: 2 },
  controls: { borderRadius: 8, paddingVertical: 10, paddingHorizontal: 14 },
})
