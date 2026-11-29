import { Image, StyleSheet, View, type LayoutChangeEvent } from 'react-native'
import { Float, Pop } from '../anim'
import { ArrowIcon } from './Icons'
import { PromoVideo } from './Spotlight'
import { Button, Card, Chip, openUrl, Reveal, Section, Txt } from './ui'
import { type Project } from '../data/content'
import { useLang } from '../i18n'
import { font, useLayout, useTheme } from '../theme'

function Links({ project }: { project: Project }) {
  const { t } = useLang()
  const { colors } = useTheme()
  return (
    <View style={styles.links}>
      {project.demo && (
        <Button
          small
          variant="primary"
          label={project.demoLabel ?? t.ui.seeDemo}
          icon={<ArrowIcon color={colors.onAccent} />}
          onPress={() => openUrl(project.demo!)}
        />
      )}
      {project.repo && (
        <Button small label={t.ui.seeCode} icon={<ArrowIcon color={colors.text} />} onPress={() => openUrl(project.repo!)} />
      )}
      {project.note && (
        <Txt size={14} muted>
          {project.note}
        </Txt>
      )}
    </View>
  )
}

function Body({ project, padding, index }: { project: Project; padding: number; index: number }) {
  const { colors } = useTheme()
  const { t } = useLang()
  return (
    <View style={{ padding, flex: 1, justifyContent: 'flex-start' }}>
      <View style={styles.meta}>
        <Txt size={13} weight="bold" color={colors.accent} style={{ fontFamily: font.mono }}>
          {String(index + 1).padStart(2, '0')}
        </Txt>
        <Chip label={project.tag} accent />
        <Txt size={13.5} muted>
          {project.period}
        </Txt>
      </View>
      <Txt size={26} weight="extrabold" style={{ letterSpacing: -0.5, lineHeight: 32, marginBottom: 6 }}>
        {project.title}
      </Txt>
      <Txt muted style={{ marginBottom: 14 }}>
        {project.description}
      </Txt>
      <View style={{ marginBottom: 18, gap: 4 }}>
        {project.highlights.map((h) => (
          <View key={h} style={styles.bullet}>
            <Txt size={15} color={colors.accent} style={{ width: 16 }}>
              •
            </Txt>
            <Txt size={15} muted style={{ flex: 1 }}>
              {h}
            </Txt>
          </View>
        ))}
      </View>
      {project.decision && (
        <View style={[styles.decision, { borderLeftColor: colors.accent, backgroundColor: colors.surface2 }]}>
          <Txt size={12} weight="bold" color={colors.accent} style={{ letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 4 }}>
            {t.ui.decision}
          </Txt>
          <Txt size={14.5} style={{ lineHeight: 22 }}>
            {project.decision}
          </Txt>
        </View>
      )}
      <View style={styles.chips}>
        {project.stack.map((s, i) => (
          <Pop key={s} index={i}>
            <Chip label={s} />
          </Pop>
        ))}
      </View>
      <Links project={project} />
    </View>
  )
}

function Featured({ project }: { project: Project }) {
  const { t } = useLang()
  const { colors } = useTheme()
  const { isDesktop, isMobile } = useLayout()
  return (
    <Card style={{ flexDirection: isDesktop ? 'row' : 'column' }}>
      <View style={[styles.media, { flex: isDesktop ? 0.46 : undefined, height: isMobile ? 330 : 380 }]}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.surface2 }]} />
        {project.image && (
          <Float amplitude={4} duration={3000} style={{ zIndex: 1 }}>
            <Image
              source={project.image}
              accessibilityLabel={`${project.title}: modo claro`}
              resizeMode="cover"
              style={[styles.phone, { height: isMobile ? 290 : 340 }]}
            />
          </Float>
        )}
        {project.video ? (
          <Float amplitude={4} duration={3000} delay={900} style={styles.phoneBack}>
            <PromoVideo src={project.video} poster={project.poster} label={t.spotlight.videoLabel} width={isMobile ? 163 : 191} />
          </Float>
        ) : (
          project.imageDark && (
          <Float amplitude={4} duration={3000} delay={900} style={styles.phoneBack}>
            <Image
              source={project.imageDark}
              accessibilityLabel={`${project.title}: modo oscuro`}
              resizeMode="cover"
              style={[styles.phone, { height: isMobile ? 290 : 340 }]}
            />
          </Float>
          )
        )}
      </View>
      <View style={{ flex: isDesktop ? 0.54 : undefined }}>
        <Body project={project} index={0} padding={isMobile ? 24 : 40} />
      </View>
    </Card>
  )
}

export function Projects({ onLayout }: { onLayout: (id: string, e: LayoutChangeEvent) => void }) {
  const { isMobile } = useLayout()
  const { t } = useLang()
  const [featured, ...rest] = t.projects
  return (
    <Section
      id="proyectos"
      eyebrow={t.projectsSection.eyebrow}
      title={t.projectsSection.title}
      subtitle={t.projectsSection.subtitle}
      onLayout={onLayout}
    >
      <Reveal>
        <Featured project={featured} />
      </Reveal>
      <View style={styles.grid}>
        {rest.map((p, i) => (
          <Reveal key={p.title} delay={i * 100} style={{ flexGrow: 1, flexBasis: 320 }}>
            <Card style={{ flex: 1 }}>
              <Body project={p} index={i + 1} padding={isMobile ? 24 : 28} />
            </Card>
          </Reveal>
        ))}
      </View>
    </Section>
  )
}

const styles = StyleSheet.create({
  decision: { borderLeftWidth: 3, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, marginBottom: 18 },
  media: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', overflow: 'hidden', paddingHorizontal: 24 },
  phone: {
    width: 165,
    aspectRatio: 0.5,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderWidth: 6,
    borderBottomWidth: 0,
    borderColor: '#111827',
    backgroundColor: '#111827',
  },
  phoneBack: { marginLeft: -24, marginBottom: -28, transform: [{ rotate: '4deg' }] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 24, marginTop: 24 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  bullet: { flexDirection: 'row' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  links: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, paddingTop: 22 },
})
