import { CtaBand } from '@/components/CtaBand'
import { PageHeader, usePageMeta } from '@/components/PageHeader'
import { Process } from '@/components/Process'

export default function ProcessPage() {
  usePageMeta(
    'How We Work | Transparent 4-Step Process — Codenstack',
    'Discover, Design, Build, Deploy & Support: a simple, transparent four-step custom software development process with live previews and no surprises.',
    '/process',
  )
  return (
    <>
      <PageHeader
        eyebrow="How we work"
        title="A simple, transparent process"
        description="Four steps, clear milestones and a live preview link throughout. You always know what’s happening and what comes next."
      />
      <Process showHeading={false} />
      <CtaBand />
    </>
  )
}
