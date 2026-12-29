import { slot4BrandConfig } from '@/editable/theme/brand.config'

const siteName = slot4BrandConfig.siteName

export const pagesContent = {
  home: {
    metadata: {
      title: 'Articles and business listings by topic',
      description: 'Read practical articles and find businesses across health, technology, travel, finance, home improvement and more.',
      openGraphTitle: 'Articles and business listings by topic',
      openGraphDescription: 'Read practical articles and find businesses, sorted by topic.',
      keywords: ['articles', 'business listings', 'business directory', 'guides'],
    },
    hero: {
      // Alternates cream / white, starting with cream.
      title: ['Explore', 'the', 'world’s', 'knowledge, businesses, and ideas'],
      empty: 'The first articles are on their way. In the meantime, you can browse the listings or search by topic.',
    },
    trending: {
      title: ['Trending Topic', 'of The Week'],
      description: 'Articles from the topics with the most new posts over the last seven days.',
    },
    latest: {
      title: ['Latest Topic', 'to Read'],
      description: 'The newest articles from every topic on the site.',
    },
    listings: {
      title: ['Newly Listed', 'Businesses'],
      description: 'The most recent additions to the business directory, one topic at a time.',
    },
    intro: {
      paragraphs: ['Practical articles and a directory of businesses, sorted by topic.'],
    },
  },
  about: {
    title: `About ${siteName}`,
    description: `${siteName} publishes articles and business listings, sorted by topic so you can find what you need quickly.`,
    values: [
      { title: 'Articles', description: 'Guides and explainers on everyday subjects, from health and finance to travel and technology.', href: '/article', action: 'Read articles' },
      { title: 'Listings', description: 'Business profiles with a description and, where the business has shared them, contact details and location.', href: '/listing', action: 'Browse listings' },
      { title: 'Search', description: 'Look across both by keyword, topic or reading time.', href: '/search', action: 'Search the site' },
    ],
  },
  contact: {
    title: `Contact ${siteName}`,
    description: 'Questions about an article, a correction to a listing, or an idea for something new: send it here.',
    formTitle: 'Send a message',
    reasons: [
      { title: 'Listings', body: 'Include the business name and what should change.' },
      { title: 'Articles', body: 'Include a link to the article you are writing about.' },
      { title: 'Everything else', body: 'Tell us what you need and how to reach you.' },
    ],
  },
  search: {
    metadata: {
      title: 'Search',
      description: 'Search articles and business listings by keyword, topic and reading time.',
    },
    title: 'Search articles and listings',
    placeholder: 'Keyword, business or topic',
    readingTimes: [
      { value: '', label: 'Any length' },
      { value: '1-2', label: '1 – 2 min reads' },
      { value: '2-3', label: '2 – 3 min reads' },
      { value: '4-', label: '4+ min reads' },
    ],
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Draft an article or business listing.',
    },
    locked: {
      title: 'Log in to start a draft',
      description: 'You need an account in this browser to write article and listing drafts.',
    },
    hero: {
      title: 'Create a draft',
      description: 'Write an article or listing draft. Drafts are saved in this browser and are not published to the site.',
    },
    formTitle: 'Draft details',
    submitLabel: 'Save draft',
    successTitle: 'Draft saved in this browser',
  },
  auth: {
    login: {
      metadataDescription: 'Log in to your account.',
      title: 'Welcome back',
      description: 'Log in to write and save drafts in this browser.',
      formTitle: 'Log in',
      submitLabel: 'Log in',
      noAccount: 'No account in this browser matches that email and password.',
      success: 'You are logged in. Taking you to the homepage.',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create an account.',
      title: 'Get started',
      description: 'Create an account to write and save drafts. It is stored in this browser only, so use a password you do not use elsewhere.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created. Taking you to the homepage.',
      loginCta: 'Log in',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related articles',
      fallbackTitle: 'Article details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Suggested articles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Official Site',
    },
  },
} as const
