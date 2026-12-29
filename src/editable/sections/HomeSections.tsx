import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import { getTaskConfig, type TaskKey } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { PostImage } from '@/editable/cards/PostImage'
import { AuthorLine, getEditableExcerpt, getEditablePostImage, getPostText, getPostTopic, postHref } from '@/editable/cards/PostCards'

export type HomeTopic = { name: string; slug: string; href: string }

const copy = pagesContent.home
const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-10'
const splitGrid = 'lg:grid lg:grid-cols-[1.305fr_1fr] lg:gap-x-12'
const seeMore = 'inline-block border-b border-current pb-0.5 text-[17px] font-medium transition hover:opacity-70'

const routeFor = (task: TaskKey) => getTaskConfig(task)?.route || `/${task}`
const topicHref = (task: TaskKey, slug: string) => `${routeFor(task)}?category=${encodeURIComponent(slug)}`

function TopicLink({ post, task, className }: { post: SitePost; task: TaskKey; className: string }) {
  const topic = getPostTopic(post)
  if (!topic) return null
  return <Link href={topicHref(task, topic.slug)} className={`inline-block underline-offset-4 hover:underline ${className}`}>{topic.name}</Link>
}

function PostImageLink({ post, href, className, sizes, eager }: { post: SitePost; href: string; className: string; sizes: string; eager?: boolean }) {
  return (
    <Link href={href} tabIndex={-1} aria-hidden="true" className={`group relative block overflow-hidden bg-[var(--slot4-media-bg)] ${className}`}>
      <PostImage src={getEditablePostImage(post)} sizes={sizes} eager={eager} className="transition duration-500 group-hover:scale-[1.03]" />
    </Link>
  )
}

function SectionHeading({ title, description, href }: { title: readonly string[]; description: string; href: string }) {
  return (
    <div className={splitGrid}>
      <h2 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.18]">
        {title.map((line) => <span key={line} className="block">{line}</span>)}
      </h2>
      <div className="mt-5 lg:mt-1">
        <p className="max-w-md text-[17px] leading-7 text-[var(--slot4-muted-text)]">{description}</p>
        <Link href={href} className={`${seeMore} mt-5`}>See More</Link>
      </div>
    </div>
  )
}

/* Olive hero: headline, one lead story, two side stories. */
export function EditableHomeHero({ posts }: { posts: SitePost[] }) {
  const [lead, ...side] = posts
  return (
    <section className="editable-on-dark bg-[var(--slot4-dark-bg)] text-white">
      <div className={`${container} pb-14 pt-12 lg:pb-52 lg:pt-20`}>
        <h1 className="text-balance text-[clamp(2.2rem,5.25vw,4.7rem)] font-semibold leading-[1.24]">
          {copy.hero.title.map((part, index) => <span key={part} className={index % 2 ? undefined : 'text-[var(--slot4-cream)]'}>{part} </span>)}
        </h1>

        {lead ? (
          <div className={`mt-9 lg:mt-14 ${splitGrid}`}>
            <article>
              <PostImageLink post={lead} href={postHref('article', lead)} className="aspect-[1.62]" sizes="(min-width: 1024px) 680px, 100vw" eager />
              <TopicLink post={lead} task="article" className="mt-6 text-[17px] font-medium text-[var(--slot4-cream)]" />
              <h2 className="mt-2 max-w-xl text-2xl font-semibold leading-[1.3] lg:text-[28px]">
                <Link href={postHref('article', lead)} className="line-clamp-3 hover:text-[var(--slot4-cream)]">{lead.title}</Link>
              </h2>
              <p className="mt-3 line-clamp-2 max-w-xl text-[17px] leading-7 text-[var(--slot4-dark-muted)]">{getEditableExcerpt(lead, 170)}</p>
            </article>

            <div className="mt-10 lg:mt-0">
              {side.slice(0, 2).map((post, index) => (
                <article key={post.id || post.slug} className={`border-t border-white/20 pt-7 ${index ? 'mt-7' : 'lg:border-t-0 lg:pt-0'}`}>
                  <TopicLink post={post} task="article" className="text-[17px] font-medium text-[var(--slot4-cream)]" />
                  <h2 className="mt-2 text-2xl font-semibold leading-[1.3] lg:text-[28px]">
                    <Link href={postHref('article', post)} className="line-clamp-2 hover:text-[var(--slot4-cream)]">{post.title}</Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 text-[17px] leading-7 text-[var(--slot4-dark-muted)]">{getEditableExcerpt(post, 150)}</p>
                </article>
              ))}
              <Link href={routeFor('article')} className={`${seeMore} mt-10`}>See More</Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 max-w-2xl lg:mt-14">
            <p className="text-lg leading-8 text-[var(--slot4-dark-muted)]">{copy.hero.empty}</p>
            <Link href={routeFor('listing')} className={`${seeMore} mt-6`}>Browse listings</Link>
          </div>
        )}
      </div>
    </section>
  )
}

function FilterSelect({ name, label, options }: { name: string; label: string; options: ReadonlyArray<{ value: string; label: string }> }) {
  return (
    <span className="relative flex min-w-0 items-center">
      <select name={name} aria-label={label} defaultValue="" className="h-12 w-full cursor-pointer appearance-none truncate bg-transparent pr-8 text-[17px] font-medium">
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-0 h-5 w-5" />
    </span>
  )
}

/* Search row plus the cream category panel that overlaps the hero's lower edge. */
export function EditableSearchAndTopics({ topics }: { topics: HomeTopic[] }) {
  return (
    <section className={`${container} ${splitGrid}`}>
      <form action="/search" role="search" className="mt-6 grid h-fit grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-6 border-b-2 border-[var(--slot4-rule)] pb-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)_auto] lg:mt-4">
        <input name="q" type="search" placeholder="Search" aria-label="Search" className="-order-2 h-12 w-full min-w-0 bg-transparent text-[17px] font-medium placeholder:text-[var(--slot4-page-text)] sm:order-none" />
        <FilterSelect name="category" label="Topic" options={[{ value: '', label: 'All topics' }, ...topics.map((topic) => ({ value: topic.slug, label: topic.name }))]} />
        <FilterSelect name="read" label="Reading time" options={pagesContent.search.readingTimes} />
        <button type="submit" aria-label="Search" className="-order-1 flex h-12 items-center justify-end transition hover:translate-x-1 sm:order-none">
          <svg viewBox="0 0 48 16" className="h-4 w-12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 8h46M39 1l7 7-7 7" /></svg>
        </button>
      </form>

      <nav aria-labelledby="home-topics" className="-mx-5 mt-10 bg-[var(--slot4-cream)] px-5 py-9 sm:-mx-10 sm:px-10 lg:relative lg:-mt-[150px] lg:ml-0 lg:mr-[calc(-1*max(2.5rem,(100vw-1240px)/2))] lg:min-h-[306px] lg:px-7">
        <h2 id="home-topics" className="text-2xl font-semibold lg:text-[27px]">Categories we have</h2>
        <ol className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-flow-col sm:grid-cols-3 sm:grid-rows-3 lg:max-w-[600px] lg:gap-y-8">
          {topics.map((topic, index) => (
            <li key={topic.slug} className="flex min-w-0 gap-3 text-[17px] leading-6">
              <span aria-hidden="true" className="shrink-0 text-[#7a7358]">{String(index + 1).padStart(2, '0')}/</span>
              <Link href={topic.href} className="min-w-0 font-medium underline-offset-4 hover:underline">{topic.name}</Link>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  )
}

function StoryCard({ post, order, last }: { post: SitePost; order: number; last: boolean }) {
  const href = postHref('article', post)
  return (
    <article style={{ order }} className={`border-b border-[var(--slot4-rule)] py-6 md:px-5 lg:px-6 ${last ? 'md:border-b-0' : ''}`}>
      <PostImageLink post={post} href={href} className="aspect-[1.6]" sizes="(min-width: 1024px) 460px, (min-width: 768px) 38vw, 100vw" />
      <TopicLink post={post} task="article" className="mt-5 text-base font-medium text-[var(--slot4-accent)]" />
      <h3 className="mt-2 text-xl font-semibold leading-[1.4] md:text-lg lg:text-[21px]">
        <Link href={href} className="hover:underline hover:decoration-1 hover:underline-offset-4">{post.title}</Link>
      </h3>
      <p className="mt-3 line-clamp-4 text-base leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 130)}</p>
      <AuthorLine post={post} className="mt-5" />
    </article>
  )
}

/* Three unequal columns separated by black rules. One column on phones, in feed order. */
export function EditableMagazineSplit({ posts, thisWeek }: { posts: SitePost[]; thisWeek: boolean }) {
  if (!posts.length) return null
  const columns = [0, 1, 2].map((column) => posts.map((post, index) => ({ post, index })).filter(({ index }) => index % 3 === column))
  const text = thisWeek ? copy.trending : copy.latest
  return (
    <section className={`${container} pt-16 lg:pt-20`}>
      <SectionHeading title={text.title} description={text.description} href={routeFor('article')} />
      <div className="mt-8 grid grid-cols-1 md:mt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,0.9fr)] lg:grid-cols-[minmax(0,212fr)_minmax(0,263fr)_minmax(0,178fr)]">
        {columns.map((items, column) => (
          <div key={column} className={`contents md:block ${column ? 'md:border-l md:border-[var(--slot4-rule)]' : 'md:[&>article]:pl-0'} ${column === 2 ? 'md:[&>article]:pr-0' : ''} md:[&>article:first-child]:pt-0`}>
            {items.map(({ post, index }, row) => <StoryCard key={post.id || post.slug} post={post} order={index} last={row === items.length - 1} />)}
          </div>
        ))}
      </div>
    </section>
  )
}

/* Ruled rows: topic, title and summary, image. */
export function EditableTimeCollections({ posts }: { posts: SitePost[] }) {
  if (!posts.length) return null
  return (
    <section className={`${container} pb-16 pt-20 lg:pb-24 lg:pt-28`}>
      <SectionHeading title={copy.listings.title} description={copy.listings.description} href={routeFor('listing')} />
      <div className="mt-6 lg:mt-8">
        {posts.map((post) => {
          const href = postHref('listing', post)
          const location = getPostText(post, 'location') || getPostText(post, 'address')
          return (
            <article key={post.id || post.slug} className="grid grid-cols-1 gap-5 border-b border-[var(--slot4-rule)] py-8 last:border-b-0 md:grid-cols-[1fr_1.15fr_1.1fr] md:gap-8 lg:grid-cols-[0.98fr_1.02fr_0.98fr] lg:gap-12 lg:py-12">
              <div className="min-w-0"><TopicLink post={post} task="listing" className="text-xl font-medium text-[var(--slot4-accent)] lg:text-[27px] lg:leading-9" /></div>
              <div className="order-last min-w-0 md:order-none">
                <h3 className="text-xl font-semibold leading-[1.4] lg:text-[22px]"><Link href={href} className="hover:underline hover:decoration-1 hover:underline-offset-4">{post.title}</Link></h3>
                <p className="mt-3 line-clamp-4 text-base leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 170)}</p>
                {location ? <p className="mt-3 line-clamp-1 text-[15px] font-medium">{location}</p> : null}
              </div>
              <PostImageLink post={post} href={href} className="aspect-[1.59]" sizes="(min-width: 768px) 380px, 100vw" />
            </article>
          )
        })}
      </div>
      <Link href={routeFor('listing')} className="mt-2 inline-flex h-12 items-center gap-3 rounded-full bg-[var(--slot4-dark-bg)] px-8 text-[17px] font-medium text-white transition hover:bg-[var(--slot4-page-text)]">View all listings <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
    </section>
  )
}
