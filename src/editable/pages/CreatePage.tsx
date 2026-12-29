'use client'

import { type FormEvent, type ReactNode, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { PageHeader } from '@/editable/shell/PageHeader'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'min-h-12 w-full border border-[#8b897c] bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-[var(--slot4-page-text)] focus:ring-1 focus:ring-[var(--slot4-page-text)]'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const activeTask = enabledTasks.find((item) => item.key === task) || enabledTasks[0]

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    const { title: heading, description } = pagesContent.create.locked
    return (
      <EditableSiteShell>
        <main>
          <PageHeader title={heading} description={description}>
            <div className="mt-9 flex flex-wrap gap-4 text-[17px] font-medium">
              <Link href="/login" className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--slot4-cream)] px-8 text-[var(--slot4-page-text)] transition hover:bg-white">Log in <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/signup" className="inline-flex h-12 items-center rounded-full border border-white px-8 transition hover:border-[var(--slot4-cream)] hover:text-[var(--slot4-cream)]">Sign up</Link>
            </div>
          </PageHeader>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main>
        <PageHeader title={pagesContent.create.hero.title} description={pagesContent.create.hero.description} />
        <section className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-10 md:px-0 lg:py-16">
          <h2 className="text-3xl font-semibold">{pagesContent.create.formTitle}</h2>
          <form onSubmit={submit} className="mt-7 grid gap-5">
            <Field label="Type">
              <select className={fieldClass} value={task} onChange={(event) => setTask(event.target.value as TaskKey)}>
                {enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
              </select>
            </Field>
            <Field label="Title"><input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} required /></Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Category (optional)"><input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} /></Field>
              <Field label="Website (optional)"><input type="url" placeholder="https://" className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} /></Field>
            </div>
            <Field label="Image URL (optional)"><input type="url" placeholder="https://" className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} /></Field>
            <Field label="Summary"><textarea className={`${fieldClass} min-h-24`} value={summary} onChange={(event) => setSummary(event.target.value)} required /></Field>
            <Field label={`${activeTask?.label || 'Post'} text`}><textarea className={`${fieldClass} min-h-56`} value={body} onChange={(event) => setBody(event.target.value)} required /></Field>
            {created ? (
              <p role="status" className="flex items-center gap-2 bg-[var(--slot4-cream)] p-4 text-base font-medium"><CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {pagesContent.create.successTitle}: {created.title}</p>
            ) : null}
            <button type="submit" className="h-12 w-fit rounded-full bg-[var(--slot4-dark-bg)] px-9 text-[17px] font-medium text-white transition hover:bg-[var(--slot4-page-text)]">{pagesContent.create.submitLabel}</button>
          </form>
        </section>
      </main>
    </EditableSiteShell>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid gap-2 text-base font-medium">{label}{children}</label>
}
