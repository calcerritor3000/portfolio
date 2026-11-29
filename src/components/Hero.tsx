import { Fragment, useContext } from 'react'
import { Image, Pressable, StyleSheet, View } from 'react-native'
import { Appear, Pulse, ReadyContext, Reveal, useCountUp } from '../anim'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { Button, Card, Container, open3D, openUrl, Txt } from './ui'
import { links } from '../data/content'
import { useLang } from '../i18n'
import { font, useLayout, useTheme } from '../theme'

// Panel "Ahora mismo": datos reales y fechados en lugar de una tarjeta de código decorativa
function NowCard({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const { colors } = useTheme()
  const n = t.now
  return (
    <Appear show={ready} dir="up" distance={30} delay={300} duration={700}>
      <View style={[styles.now, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={[styles.nowHead, { borderBottomColor: colors.border }]}>
          <Txt size={14} weight="bold" color={colors.accent} style={{ fontFamily: font.mono }}>
            {'// ' + n.title.toLowerCase()}
          </Txt>
          <Txt size={12.5} muted>
            {n.updated}
          </Txt>
        </View>
        {n.items.map((it, i) => (
          <View key={it.label} style={[styles.nowRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <Txt size={12} weight="bold" muted style={{ letterSpacing: 0.6, textTransform: 'uppercase', lineHeight: 16 }}>
              {it.label}
            </Txt>
            <Txt size={15.5} weight="medium" style={{ lineHeight: 22 }}>
              {it.value}
            </Txt>
          </View>
        ))}
      </View>
    </Appear>
  )
}

function SocialButton({ label, url, children }: { label: string; url: string; children: React.ReactNode }) {
  const { colors } = useTheme()
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={() => openUrl(url)}
      style={({ hovered }: { hovered?: boolean; pressed: boolean }) => [
        styles.social,
        { backgroundColor: colors.surface, borderColor: hovered ? colors.accent : colors.border, transform: [{ translateY: hovered ? -3 : 0 }] },
      ]}
    >
      {children}
    </Pressable>
  )
}

function StatValue({ value, show }: { value: string; show: boolean }) {
  const { colors } = useTheme()
  const numeric = /^\d+$/.test(value)
  const n = useCountUp(numeric ? Number(value) : 0, show && numeric)
  return (
    <Txt size={30} weight="extrabold" color={colors.accent} style={{ lineHeight: 36 }}>
      {numeric ? n : value}
    </Txt>
  )
}

function StatCell({ value, label, width, index }: { value: string; label: string; width: '50%' | '25%'; index: number }) {
  const ready = useContext(ReadyContext)
  return (
    <Reveal delay={index * 120} style={{ width, padding: 12 }}>
      <StatValue value={value} show={ready} />
      <Txt size={14} muted style={{ lineHeight: 20 }}>
        {label}
      </Txt>
    </Reveal>
  )
}


export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  const { colors } = useTheme()
  const { isMobile, isDesktop } = useLayout()
  const { t } = useLang()
  const ready = useContext(ReadyContext)
  const titleSize = isMobile ? 38 : 62
  const titleLine = isMobile ? 44 : 68

  return (
    <View style={{ paddingTop: (isDesktop ? 96 : 64) + 64, overflow: 'hidden' }}>

      <Container style={{ flexDirection: isDesktop ? 'row' : 'column', alignItems: isDesktop ? 'center' : 'stretch', gap: 48 }}>
        <View style={{ flex: isDesktop ? 1.15 : undefined }}>
          <Appear show={ready} dir="up" delay={100} style={{ maxWidth: '100%' }}>
            <View style={styles.intro}>
              <View style={[styles.avatarRing, { borderColor: colors.accent }]}>
                <Image
                  source={links.photo}
                  accessibilityLabel={t.ui.photoAlt}
                  resizeMode="cover"
                  style={[styles.avatar, { borderColor: colors.bg }]}
                />
              </View>
              <View style={[styles.badge, { backgroundColor: colors.surface, borderColor: colors.border, flexShrink: 1 }]}>
                <Pulse color={colors.success} />
                <Txt size={13.5} muted style={{ flexShrink: 1 }}>
                  {t.profile.availability}
                </Txt>
              </View>
            </View>
          </Appear>

          <View style={[styles.title, { columnGap: isMobile ? 9 : 16 }]}>
            {t.hero.title.map((w, i) => (
              <Fragment key={w + i}>
              {i === t.hero.breakBefore && <View style={{ width: '100%', height: 0 }} />}
              <Appear show={ready} dir="up" distance={40} delay={120 + i * 70} duration={700}>
                <Txt
                  size={titleSize}
                  weight="extrabold"
                  color={i === t.hero.accentIndex ? colors.accent : undefined}
                  style={{ lineHeight: titleLine, letterSpacing: isMobile ? -1 : -2 }}
                >
                  {w}
                </Txt>
              </Appear>
              </Fragment>
            ))}
          </View>

          <Appear show={ready} dir="up" delay={420} duration={600}>
            <Txt size={17} muted style={{ maxWidth: 560 }}>
              <Txt size={17} weight="semibold">
                {t.profile.role}
              </Txt>
              {' · ' + links.location + '. ' + t.profile.intro}
            </Txt>
          </Appear>
          <Appear show={ready} dir="up" delay={560} style={styles.actions}>
            {/* Un único botón principal; el resto, con menos peso visual */}
            <Button label={t.ui.seeProjects} variant="primary" onPress={() => onNavigate('proyectos')} />
            <Button label={t.ui.explore3d} onPress={open3D} />
            <Button label={t.ui.downloadCv} variant="text" onPress={() => openUrl(links.cv)} />
          </Appear>
          <Appear show={ready} dir="up" delay={680} style={styles.socials}>
            <SocialButton label="GitHub" url={links.github}>
              <GitHubIcon color={colors.muted} />
            </SocialButton>
            <SocialButton label="LinkedIn" url={links.linkedin}>
              <LinkedInIcon color={colors.muted} />
            </SocialButton>
          </Appear>
        </View>
        <View style={{ flex: isDesktop ? 0.85 : undefined }}>
          <NowCard ready={ready} />
        </View>
      </Container>

      <Container style={{ marginTop: 56 }}>
        <Reveal dir="scale">
          <Card lift={4} style={styles.stats}>
            {t.stats.map((s, i) => (
              <StatCell key={s.label} value={s.value} label={s.label} width={isMobile ? '50%' : '25%'} index={i} />
            ))}
          </Card>
        </Reveal>
      </Container>
    </View>
  )
}

const styles = StyleSheet.create({
  intro: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatarRing: { width: 108, height: 108, borderRadius: 54, padding: 3, borderWidth: 2 },
  avatar: { width: 98, height: 98, borderRadius: 49, borderWidth: 0 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  title: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, marginTop: 18, marginBottom: 20 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 28 },
  socials: { flexDirection: 'row', gap: 14, marginTop: 28 },
  social: { width: 42, height: 42, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  now: { borderWidth: 1, borderRadius: 14, overflow: 'hidden' },
  nowHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingVertical: 14, paddingHorizontal: 22, borderBottomWidth: 1 },
  nowRow: { paddingVertical: 14, paddingHorizontal: 22, gap: 3 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', padding: 12 },
})
