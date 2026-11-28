import { useState } from 'react'
import { StyleSheet, TextInput, View, type LayoutChangeEvent } from 'react-native'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'
import { Button, Container, openUrl, Reveal, Txt } from './ui'
import { track } from '../analytics'
import { links } from '../data/content'
import { useLang } from '../i18n'
import { font, useLayout, useTheme } from '../theme'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Formulario sin servidor: valida los campos y abre la app de correo del visitante
 * con el mensaje ya escrito (mailto). Así no hace falta backend ni servicios de terceros.
 */
function ContactForm() {
  const { t } = useLang()
  const { colors } = useTheme()
  const f = t.contact.form
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({})
  const [sent, setSent] = useState(false)

  const submit = () => {
    const next: typeof errors = {}
    if (!name.trim()) next.name = f.errors.name
    if (!EMAIL_RE.test(email.trim())) next.email = f.errors.email
    if (!message.trim()) next.message = f.errors.message
    setErrors(next)
    if (Object.keys(next).length) return
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    openUrl(`mailto:${links.email}?subject=${encodeURIComponent(`${t.contact.subject}: ${name.trim()}`)}&body=${encodeURIComponent(body)}`)
    track('formulario de contacto')
    setSent(true)
  }

  const field = (value: string, onChange: (v: string) => void, placeholder: string, error?: string, props?: object, style?: object) => (
    <View style={{ gap: 4 }}>
      <TextInput
        value={value}
        onChangeText={(v) => {
          onChange(v)
          setSent(false)
        }}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        accessibilityLabel={placeholder}
        style={[styles.input, { backgroundColor: colors.bg, borderColor: error ? '#dc2626' : colors.border, color: colors.text }, style]}
        {...props}
      />
      {error && (
        <Txt size={12.5} color="#dc2626">
          {error}
        </Txt>
      )}
    </View>
  )

  return (
    <View style={styles.form}>
      <View style={styles.row}>
        <View style={{ flex: 1, minWidth: 200 }}>{field(name, setName, f.name, errors.name, { autoComplete: 'name' })}</View>
        <View style={{ flex: 1, minWidth: 200 }}>
          {field(email, setEmail, f.email, errors.email, { autoComplete: 'email', keyboardType: 'email-address', autoCapitalize: 'none' })}
        </View>
      </View>
      {field(message, setMessage, f.message, errors.message, { multiline: true, numberOfLines: 4 }, { height: 120, textAlignVertical: 'top' })}
      <View style={{ alignItems: 'flex-start', gap: 8 }}>
        <Button variant="primary" label={f.send} icon={<MailIcon size={18} color={colors.onAccent} />} onPress={submit} />
        <Txt size={12.5} muted>
          {sent ? f.sent : f.hint}
        </Txt>
      </View>
    </View>
  )
}

export function Contact({ onLayout }: { onLayout: (id: string, e: LayoutChangeEvent) => void }) {
  const { t } = useLang()
  const { colors } = useTheme()
  const { isMobile } = useLayout()
  return (
    <View onLayout={(e) => onLayout('contacto', e)}>
      <Container style={{ paddingTop: isMobile ? 56 : 80 }}>
        <Reveal dir="scale">
          <View style={[styles.box, { padding: isMobile ? 22 : 48, backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Txt size={isMobile ? 28 : 40} weight="extrabold" style={{ textAlign: 'center', letterSpacing: -1, lineHeight: isMobile ? 34 : 46 }}>
              {t.contact.title}
            </Txt>
            <Txt muted style={{ textAlign: 'center', maxWidth: 520, marginTop: 8 }}>
              {t.contact.text}
            </Txt>
            <ContactForm />
            <View style={styles.actions}>
              <Button label={links.email} icon={<MailIcon size={18} color={colors.text} />} onPress={() => openUrl(`mailto:${links.email}`)} />
              <Button label="LinkedIn" icon={<LinkedInIcon size={18} color={colors.text} />} onPress={() => openUrl(links.linkedin)} />
              <Button label="GitHub" icon={<GitHubIcon size={18} color={colors.text} />} onPress={() => openUrl(links.github)} />
            </View>
          </View>
        </Reveal>
      </Container>
      <Container style={{ paddingVertical: 40 }}>
        <Txt size={13.5} muted style={{ textAlign: 'center' }}>
          © {new Date().getFullYear()} {links.name} · {t.footer}
        </Txt>
      </Container>
    </View>
  )
}

const styles = StyleSheet.create({
  box: { borderRadius: 20, borderWidth: 1, alignItems: 'center', overflow: 'hidden' },
  form: { width: '100%', maxWidth: 620, gap: 12, marginTop: 28 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: font.regular,
    fontSize: 15,
  },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 28 },
})
