import { CtaBand } from '@/components/CtaBand'
import { PageHeader, usePageMeta } from '@/components/PageHeader'
import { TechStack } from '@/components/TechStack'

export default function TechPage() {
  usePageMeta(
    'Tech Stack | React, Node.js, Python, AI & More — Codenstack',
    'The modern, proven technologies Codenstack uses to build SaaS and custom software: React, Next.js, Node.js, Python, FastAPI, PostgreSQL, MongoDB and OpenAI.',
    '/tech',
  )
  return (
    <>
      <PageHeader
        eyebrow="Tech stack"
        title="Modern, proven tools"
        description="We pick reliable technology where it matters and modern tooling where it speeds you up, so your product is easy to maintain and hire for."
      />
      <TechStack showHeading={false} />
      <CtaBand />
    </>
  )
}
