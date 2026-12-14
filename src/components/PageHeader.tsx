import { useEffect, type ReactNode } from 'react'

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/** Sets title, description, canonical, OG and Twitter tags for each page. */
export function usePageMeta(title: string, description: string, path = '') {
  useEffect(() => {
    const url = `https://codenstack.in${path || window.location.pathname}`
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
  }, [title, description, path])
}

/** Top banner used by every inner page. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: ReactNode
  description: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden pt-12 pb-8 md:pt-20 md:pb-10">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-in relative mx-auto max-w-6xl px-5">
        <p className="font-mono text-xs tracking-[0.25em] text-teal-700 uppercase">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] font-extrabold tracking-tight text-navy text-balance md:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
        {children}
      </div>
    </section>
  )
}
