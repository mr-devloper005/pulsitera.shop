import type { Metadata } from 'next'
import Link from 'next/link'
import { buildPageMetadata } from '@/lib/seo'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const copy = pagesContent.auth.login

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Log in', description: copy.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="grid lg:min-h-[680px] lg:grid-cols-2">
        <div className="editable-on-dark flex bg-[var(--slot4-dark-bg)] text-white lg:justify-end">
          <div className="w-full px-5 py-12 sm:px-10 lg:max-w-[660px] lg:py-24">
            <h1 className="text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.15]">{copy.title}</h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-[var(--slot4-dark-muted)]">{copy.description}</p>
          </div>
        </div>
        <div className="w-full px-5 py-12 sm:px-10 lg:max-w-[660px] lg:py-24 lg:pl-20">
          <h2 className="text-3xl font-semibold">{copy.formTitle}</h2>
          <EditableLocalLoginForm />
          <p className="mt-6 text-base text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="font-semibold text-[var(--slot4-accent)] underline underline-offset-4">{copy.createCta}</Link></p>
        </div>
      </main>
    </EditableSiteShell>
  )
}
