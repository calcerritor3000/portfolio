import { StyleSheet, View, type LayoutChangeEvent } from 'react-native'
import { Card, Reveal, Section, Txt } from './ui'
import { useLang } from '../i18n'
import { font, useLayout, useTheme } from '../theme'

// "Cómo trabajo": el proceso real, incluido cómo uso la IA
export function Method({ onLayout }: { onLayout: (id: string, e: LayoutChangeEvent) => void }) {
  const { t } = useLang()
  const { colors } = useTheme()
  const { isMobile, isDesktop } = useLayout()
  const width = isDesktop ? '20%' : isMobile ? '100%' : '50%'
  const m = t.method
  return (
    <Section id="metodo" eyebrow={m.eyebrow} title={m.title} subtitle={m.subtitle} onLayout={onLayout}>
      <View style={styles.grid}>
        {m.steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} style={{ width, padding: 8 }}>
            <Card style={{ padding: 22, flex: 1 }}>
              <Txt size={13} weight="bold" color={colors.accent} style={{ fontFamily: font.mono, marginBottom: 10 }}>
                {String(i + 1).padStart(2, '0')}
              </Txt>
              <Txt size={17} weight="bold" style={{ marginBottom: 6 }}>
                {s.title}
              </Txt>
              <Txt size={14.5} muted style={{ lineHeight: 22 }}>
                {s.text}
              </Txt>
            </Card>
          </Reveal>
        ))}
      </View>
    </Section>
  )
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', margin: -8 },
})
