import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { PageHeader } from '@/editable/shell/PageHeader'

export default function ContactPage() {
  const { title, description, formTitle, reasons } = pagesContent.contact
  return (
    <EditableSiteShell>
      <main>
        <PageHeader title={title} description={description} />
        <section className="mx-auto grid w-full max-w-[var(--editable-container)] gap-12 px-5 py-12 sm:px-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:py-20">
          <div>
            <h2 className="text-3xl font-semibold">{formTitle}</h2>
            <EditableContactLeadForm />
          </div>
          <div className="h-fit bg-[var(--slot4-cream)] p-7 lg:p-9">
            <h2 className="text-2xl font-semibold">What to include</h2>
            <dl className="mt-6 grid gap-6">
              {reasons.map((reason) => (
                <div key={reason.title}>
                  <dt className="text-[17px] font-semibold">{reason.title}</dt>
                  <dd className="mt-1 text-base leading-7 text-[#565139]">{reason.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
