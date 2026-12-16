import { CtaBand } from '@/components/CtaBand'
import { PageHeader, usePageMeta } from '@/components/PageHeader'
import { Products } from '@/components/Products'
import { Services } from '@/components/Services'

export default function ServicesPage() {
  usePageMeta(
    'AI Agents, Business Automation & SaaS Solutions | Codenstack',
    'AI voice agents, intelligent automation, custom SaaS, CRM, e-commerce and workforce management solutions. Live demos of every product we have built.',
    '/services',
  )
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="AI solutions and software we build"
        description="From intelligent AI agents to full-stack SaaS applications — focused on software that solves real business problems. Below are the services we offer and live products that show them in action."
      />
      <Services showHeading={false} />
      <Products />
      <CtaBand title="Want something like this for your business?" />
    </>
  )
}
