import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { BrandMark } from '@/editable/shell/BrandMark'

export function EditableFooter() {
  const { description, columns } = globalContent.footer
  return (
    <footer className="editable-on-dark bg-[var(--slot4-dark-bg)] text-white">
      <div className="mx-auto grid w-full max-w-[var(--editable-container)] gap-12 px-5 py-14 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:py-20">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <BrandMark />
            <span className="text-2xl font-semibold">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-6 max-w-md text-base leading-7 text-[var(--slot4-dark-muted)]">{description}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-base font-semibold text-[var(--slot4-cream)]">{column.title}</h2>
              <ul className="mt-4 space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}><Link href={link.href} className="inline-block py-1.5 text-base underline-offset-4 hover:underline">{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto w-full max-w-[var(--editable-container)] px-5 py-6 text-sm text-[var(--slot4-dark-muted)] sm:px-10">© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
