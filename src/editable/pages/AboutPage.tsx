import Link from 'next/link'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { PageHeader } from '@/editable/shell/PageHeader'

export default function AboutPage() {
  const { title, description, values } = pagesContent.about
  return (
    <EditableSiteShell>
      <main>
        <PageHeader title={title} description={description} />
        <section className="mx-auto w-full max-w-[var(--editable-container)] px-5 py-6 sm:px-10 lg:py-14">
          {values.map((value) => (
            <article key={value.title} className="grid gap-4 border-b border-[var(--slot4-rule)] py-9 last:border-b-0 md:grid-cols-[1fr_1.3fr_auto] md:gap-12 lg:py-12">
              <h2 className="text-2xl font-medium text-[var(--slot4-accent)] lg:text-[27px]">{value.title}</h2>
              <p className="max-w-xl text-[17px] leading-8">{value.description}</p>
              <Link href={value.href} className="h-fit w-fit border-b border-current pb-0.5 text-[17px] font-medium transition hover:opacity-70">{value.action}</Link>
            </article>
          ))}
        </section>
      </main>
    </EditableSiteShell>
  )
}
