import type { Metadata } from 'next'
import { SchemaJsonLd } from '@/components/seo/schema-jsonld'
import { SITE_CONFIG } from '@/lib/site-config'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { buildPageMetadata } from '@/lib/seo'
import type { SitePost } from '@/lib/site-connector'
import { fetchPaginatedTaskPosts } from '@/lib/task-data'
import { dedupePosts, getPostTopic } from '@/editable/cards/PostCards'
import { pagesContent } from '@/editable/content/pages.content'
import {
  EditableHomeHero,
  EditableMagazineSplit,
  EditableSearchAndTopics,
  EditableTimeCollections,
  type HomeTopic,
} from '@/editable/sections/HomeSections'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { Ads } from '@/lib/ads'

export const revalidate = 300

const HERO_COUNT = 3
const TRENDING_COUNT = 9
const LISTING_COUNT = 6
const TOPIC_COUNT = 9
const WEEK_MS = 7 * 24 * 60 * 60 * 1000

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/',
    title: pagesContent.home.metadata.title,
    description: pagesContent.home.metadata.description,
    openGraphTitle: pagesContent.home.metadata.openGraphTitle,
    openGraphDescription: pagesContent.home.metadata.openGraphDescription,
    image: SITE_CONFIG.defaultOgImage,
    keywords: [...pagesContent.home.metadata.keywords],
  })
}

/** Posts bucketed by topic, busiest topic first. Feed order (newest first) is kept inside a bucket. */
function groupByTopic(posts: SitePost[]) {
  const groups = new Map<string, SitePost[]>()
  for (const post of posts) {
    const slug = getPostTopic(post)?.slug || ''
    groups.set(slug, [...(groups.get(slug) || []), post])
  }
  return [...groups.entries()].sort((a, b) => b[1].length - a[1].length)
}

/** Takes one post from each topic in turn, so a single busy topic cannot fill a section. */
function spreadTopics(posts: SitePost[], count: number) {
  const queues = groupByTopic(posts).map(([, items]) => [...items])
  const picked: SitePost[] = []
  while (picked.length < count && queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      const next = queue.shift()
      if (next && picked.length < count) picked.push(next)
    }
  }
  return picked
}

/*
  The backend has no view counts, so "trending" means the topics with the most
  posts published in the last seven days. Falls back to the latest articles when
  the past week cannot fill the section.
*/
function pickTrending(posts: SitePost[]) {
  const since = Date.now() - WEEK_MS
  const recent = posts.filter((post) => new Date(post.publishedAt || 0).getTime() >= since)
  const thisWeek = recent.length >= TRENDING_COUNT
  return { thisWeek, posts: spreadTopics(thisWeek ? recent : posts, TRENDING_COUNT) }
}

/** Topics that have posts, busiest first. Before any post exists, the site's own category list. */
function buildTopics(articles: SitePost[], listings: SitePost[]): HomeTopic[] {
  const withArticles = new Set(articles.map((post) => getPostTopic(post)?.slug))
  const topics = groupByTopic([...articles, ...listings]).filter(([slug]) => slug).slice(0, TOPIC_COUNT).map(([slug, items]) => ({
    slug,
    name: getPostTopic(items[0])?.name || slug,
    href: `${withArticles.has(slug) ? '/article' : '/listing'}?category=${encodeURIComponent(slug)}`,
  }))
  if (topics.length) return topics
  return CATEGORY_OPTIONS.slice(0, TOPIC_COUNT).map(({ name, slug }) => ({ name, slug, href: `/article?category=${slug}` }))
}

export default async function HomePage() {
  const [articleFeed, listingFeed] = await Promise.all([
    fetchPaginatedTaskPosts('article', { limit: 100 }),
    fetchPaginatedTaskPosts('listing', { limit: 100 }),
  ])
  const articles = dedupePosts(articleFeed.posts)
  const listings = dedupePosts(listingFeed.posts)
  const hero = spreadTopics(articles.slice(0, 20), HERO_COUNT)
  const trending = pickTrending(articles.filter((post) => !hero.includes(post)))
  const baseUrl = SITE_CONFIG.baseUrl.replace(/\/$/, '')

  return (
    <EditableSiteShell>
      <main>
        <SchemaJsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: SITE_CONFIG.name,
            url: baseUrl,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${baseUrl}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            },
          }}
        />
        <EditableHomeHero posts={hero} />
        <EditableSearchAndTopics topics={buildTopics(articles, listings)} />
        <Ads slot="header" showLabel eager className="mx-auto mt-14 w-full px-5" />
        <EditableMagazineSplit posts={trending.posts} thisWeek={trending.thisWeek} />
        <EditableTimeCollections posts={spreadTopics(listings, LISTING_COUNT)} />
        <Ads slot="sidebar" showLabel className="mx-auto mb-14 w-full px-5" />
        {articles.length || listings.length ? null : <div className="h-16 lg:h-24" />}
      </main>
    </EditableSiteShell>
  )
}
