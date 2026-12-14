import { About } from '@/components/About'
import { CtaBand } from '@/components/CtaBand'
import { PageHeader, usePageMeta } from '@/components/PageHeader'

export default function AboutPage() {
  usePageMeta(
    'About | Codenstack — Custom Software Studio by Ayush Vishnoi',
    'Codenstack is a custom software development studio founded by Ayush Vishnoi. We build HRMS software, AI voice agents, SaaS products and CRM solutions directly with clients.',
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
