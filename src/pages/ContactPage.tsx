import { Contact } from '@/components/Contact'
import { PageHeader, usePageMeta } from '@/components/PageHeader'

export default function ContactPage() {
  usePageMeta(
    'Contact | Start Your AI or Software Project — Codenstack',
    'Get in touch with Codenstack to discuss your AI voice agent, automation, SaaS or custom software project. Email ayush.vishnoi@codenstack.in or send a message.',
    '/contact',
  )
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build something together"
        description="Tell us a little about your project. No sales pitch, just a straight answer on whether we can help."
      />
      <Contact showHeading={false} />
    </>
  )
}
