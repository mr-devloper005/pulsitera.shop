'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { BrandMark } from '@/editable/shell/BrandMark'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const links = globalContent.nav.primaryLinks
  const cta = session ? globalContent.nav.actions.secondary : globalContent.nav.actions.primary
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="editable-on-dark sticky top-0 z-50 border-b border-white/15 bg-[var(--slot4-dark-bg)] text-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[var(--editable-container)] items-center justify-between gap-6 px-5 sm:px-10 lg:h-[92px]">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <BrandMark className="h-10 w-10 lg:h-12 lg:w-12" />
          <span className="truncate text-xl font-semibold lg:text-2xl">{SITE_CONFIG.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-11">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`whitespace-nowrap text-[17px] font-medium transition hover:text-[var(--slot4-cream)] ${isActive(item.href) ? 'text-[var(--slot4-cream)]' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          {session ? (
            <button type="button" onClick={logout} className="whitespace-nowrap text-[17px] font-medium transition hover:text-[var(--slot4-cream)]">Log out</button>
          ) : null}
          <Link href={cta.href} className="ml-2 inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full border border-white px-8 text-[17px] font-medium transition hover:border-[var(--slot4-cream)] hover:bg-[var(--slot4-cream)] hover:text-[var(--slot4-page-text)]">
            {cta.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/15 px-5 pb-7 pt-3 sm:px-10 lg:hidden">
          {[...links, ...(session ? [] : [{ label: 'Log in', href: '/login' }])].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`block border-b border-white/10 py-4 text-lg font-medium ${isActive(item.href) ? 'text-[var(--slot4-cream)]' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          {session ? (
            <button type="button" onClick={() => { logout(); setOpen(false) }} className="block w-full border-b border-white/10 py-4 text-left text-lg font-medium">Log out</button>
          ) : null}
          <Link href={cta.href} onClick={() => setOpen(false)} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white text-base font-medium">
            {cta.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      ) : null}
    </header>
  )
}
