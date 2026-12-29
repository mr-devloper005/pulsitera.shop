import type { ReactNode } from 'react'

/** Olive title band that opens every inner page, matching the homepage hero. */
export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="editable-on-dark bg-[var(--slot4-dark-bg)] text-white">
      <div className="mx-auto w-full max-w-[var(--editable-container)] px-5 py-12 sm:px-10 lg:py-20">
        <h1 className="max-w-[20ch] text-balance text-[clamp(2.1rem,4.4vw,3.75rem)] font-semibold leading-[1.15]">{title}</h1>
        {description ? <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--slot4-dark-muted)] sm:text-lg sm:leading-8">{description}</p> : null}
        {children}
      </div>
    </header>
  )
}
