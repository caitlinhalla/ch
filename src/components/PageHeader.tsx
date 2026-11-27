import type { ReactNode } from "react"

const SITE_NAME = "Caitlin Halla"

/** Page title block. Also sets the browser tab title (React 19 hoists <title>). */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mb-8 sm:mb-10">
      <title>{`${title} · ${SITE_NAME}`}</title>
      <h1 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
      {children && <p className="mt-3 max-w-prose text-base text-muted-foreground sm:text-lg">{children}</p>}
    </header>
  )
}
