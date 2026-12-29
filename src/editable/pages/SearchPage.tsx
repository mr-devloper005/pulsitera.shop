import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { CATEGORY_OPTIONS, normalizeCategory } from '@/lib/categories'
import { fetchSiteFeed, type SitePost } from '@/lib/site-connector'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { PostImage } from '@/editable/cards/PostImage'
import { AuthorLine, dedupePosts, getEditableExcerpt, getEditablePostImage, getPostText, getPostTopic, getReadingMinutes, postHref, toPlainText } from '@/editable/cards/PostCards'
import { EmptyState } from '@/editable/components/EmptyStates'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { PageHeader } from '@/editable/shell/PageHeader'

export const revalidate = 3

const copy = pagesContent.search
const PAGE_SIZE = 24
// Kept under Next's 2 MB limit for one cached response, so repeat searches are fast.
const FEED_LIMIT: Partial<Record<TaskKey, number>> = { article: 700, listing: 500 }

type SearchParams = { q?: string; category?: string; task?: string; read?: string; page?: string }
type Result = { post: SitePost; task: TaskKey }

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/search', title: copy.metadata.title, description: copy.metadata.description })
}

const first = (value: unknown) => String((Array.isArray(value) ? value[0] : value) || '').trim()

function matchesQuery(post: SitePost, words: string[]) {
  if (!words.length) return true
  const text = [
    post.title,
    post.summary,
    getPostText(post, 'body') || getPostText(post, 'description'),
    getPostText(post, 'location'),
    getPostTopic(post)?.name,
    ...(post.tags || []),
  ].map(toPlainText).join(' ').toLowerCase()
  return words.every((word) => text.includes(word))
}

function matchesReadingTime(post: SitePost, range: string) {
  if (!range) return true
  const [min, max] = range.split('-').map(Number)
  const minutes = getReadingMinutes(post)
  return minutes >= min && (!max || minutes <= max)
}

function ResultCard({ post, task }: Result) {
  const href = postHref(task, post)
  const topic = getPostTopic(post)
  return (
    <article className="flex min-w-0 flex-col border-b border-[var(--slot4-rule)] pb-7">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[1.6] overflow-hidden bg-[var(--slot4-media-bg)]">
        <PostImage src={getEditablePostImage(post)} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="transition duration-500 group-hover:scale-[1.03]" />
      </Link>
      <p className="mt-5 text-base font-medium text-[var(--slot4-accent)]">{[task === 'listing' ? 'Listing' : 'Article', topic?.name].filter(Boolean).join(' · ')}</p>
      <h2 className="mt-2 text-xl font-semibold leading-[1.4]"><Link href={href} className="hover:underline hover:decoration-1 hover:underline-offset-4">{post.title}</Link></h2>
      <p className="mt-3 line-clamp-3 text-base leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 150)}</p>
      {task === 'article' ? <AuthorLine post={post} className="mt-auto pt-5" /> : null}
    </article>
  )
}

function Select({ name, label, value, options }: { name: string; label: string; value: string; options: ReadonlyArray<{ value: string; label: string }> }) {
  return (
    <span className="relative flex min-w-0 items-center border-b border-white/40">
      <select name={name} aria-label={label} defaultValue={value} className="h-12 w-full cursor-pointer appearance-none truncate bg-transparent pr-8 text-[17px] font-medium text-white [&>option]:text-[var(--slot4-page-text)]">
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-0 h-5 w-5" />
    </span>
  )
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<SearchParams> }) {
  const params = (await searchParams) || {}
  const query = first(params.q)
  const category = first(params.category) ? normalizeCategory(first(params.category)) : ''
  const read = copy.readingTimes.some((item) => item.value === first(params.read)) ? first(params.read) : ''
  const enabled = SITE_CONFIG.tasks.filter((item) => item.enabled)
  const task = enabled.some((item) => item.key === first(params.task)) ? first(params.task) : ''
  const page = Math.max(1, Math.floor(Number(first(params.page))) || 1)

  // A reading-time filter only makes sense for articles.
  const tasks = enabled.filter((item) => (!task || item.key === task) && (!read || item.key === 'article'))
  const feeds = await Promise.all(tasks.map(async ({ key, contentType }) => {
    const feed = await fetchSiteFeed(FEED_LIMIT[key] || 300, { task: contentType, category: category || undefined })
    return dedupePosts(feed?.posts || []).map((post) => ({ post, task: key }))
  }))

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const inTitle = ({ post }: Result) => words.length > 0 && words.every((word) => post.title.toLowerCase().includes(word))
  const results = feeds.flat()
    .filter(({ post }) => (!category || getPostTopic(post)?.slug === category) && matchesReadingTime(post, read) && matchesQuery(post, words))
    .sort((a, b) => Number(inTitle(b)) - Number(inTitle(a)) || String(b.post.publishedAt || '').localeCompare(String(a.post.publishedAt || '')))
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const pageHref = (target: number) => {
    const next = new URLSearchParams()
    for (const [key, value] of Object.entries({ q: query, category, task, read, page: target > 1 ? String(target) : '' })) if (value) next.set(key, value)
    return next.size ? `/search?${next}` : '/search'
  }

  return (
    <EditableSiteShell>
      <main>
        <PageHeader title={copy.title}>
          <form action="/search" role="search" className="mt-9 max-w-4xl">
            <div className="flex items-end gap-6 border-b-2 border-white pb-1">
              <input name="q" type="search" defaultValue={query} placeholder={copy.placeholder} aria-label="Search" className="h-14 min-w-0 flex-1 bg-transparent text-xl font-medium text-white placeholder:text-[var(--slot4-dark-muted)]" />
              <button type="submit" className="h-14 shrink-0 text-[17px] font-medium text-[var(--slot4-cream)] hover:underline hover:underline-offset-4">Search</button>
            </div>
            <div className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-3">
              <Select name="category" label="Topic" value={category} options={[{ value: '', label: 'All topics' }, ...CATEGORY_OPTIONS.map((item) => ({ value: item.slug, label: item.name }))]} />
              <Select name="task" label="Content type" value={task} options={[{ value: '', label: 'Articles and listings' }, ...enabled.map((item) => ({ value: item.key, label: item.key === 'listing' ? 'Listings' : `${item.label}s` }))]} />
              <Select name="read" label="Reading time" value={read} options={copy.readingTimes} />
            </div>
          </form>
        </PageHeader>

        <section className="mx-auto w-full max-w-[var(--editable-container)] px-5 py-12 sm:px-10 lg:py-16">
          {visible.length ? (
            <>
              <h2 className="text-2xl font-semibold lg:text-3xl">{query ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”` : 'Latest posts'}</h2>
              <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((result) => <ResultCard key={`${result.task}-${result.post.slug}`} {...result} />)}
              </div>
              {results.length > PAGE_SIZE ? (
                <nav aria-label="Pages" className="mt-14 flex items-center justify-between gap-4 border-t border-[var(--slot4-rule)] pt-6 text-[17px] font-medium">
                  {page > 1 ? <Link href={pageHref(page - 1)} className="py-2 underline-offset-4 hover:underline">Previous</Link> : <span />}
                  <span className="text-[var(--slot4-muted-text)]">Page {page} of {Math.ceil(results.length / PAGE_SIZE)}</span>
                  {page * PAGE_SIZE < results.length ? <Link href={pageHref(page + 1)} className="py-2 underline-offset-4 hover:underline">Next</Link> : <span />}
                </nav>
              ) : null}
            </>
          ) : (
            <EmptyState title={query ? `Nothing found for “${query}”` : 'Nothing found'} description="Try a different keyword, or remove one of the filters." actionLabel="Clear search" actionHref="/search" />
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
