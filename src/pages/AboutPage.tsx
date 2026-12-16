import { About } from '@/components/About'
import { CtaBand } from '@/components/CtaBand'
import { PageHeader, usePageMeta } from '@/components/PageHeader'

export default function AboutPage() {
  usePageMeta(
    'About | Codenstack — AI & Software Development Studio by Ayush Vishnoi',
    'Codenstack is an AI-first software development studio founded by Ayush Vishnoi. We build AI voice agents, intelligent automation, custom SaaS and business software directly with clients.',
    '/about',
  )
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The people behind Codenstack"
        description="A small, independent studio that cares about doing honest, careful work."
      />
      <About />
      <CtaBand />
    </>
  )
}
