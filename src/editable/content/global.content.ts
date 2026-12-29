import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Articles and business listings',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Articles and business listings',
    primaryLinks: [
      { label: 'Articles', href: '/article' },
      { label: 'Listings', href: '/listing' },
      { label: 'Search', href: '/search' },
      { label: 'Contact', href: '/contact' },
      { label: 'About Us', href: '/about' },
    ],
    actions: {
      primary: { label: 'Get Started', href: '/signup' },
      secondary: { label: 'Create', href: '/create' },
    },
  },
  footer: {
    tagline: 'Articles and business listings',
    description: 'Practical articles and a directory of businesses, sorted by topic.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Articles', href: '/article' },
          { label: 'Listings', href: '/listing' },
          { label: 'Search', href: '/search' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About Us', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
      {
        title: 'Account',
        links: [
          { label: 'Log in', href: '/login' },
          { label: 'Sign up', href: '/signup' },
          { label: 'Create', href: '/create' },
        ],
      },
    ],
    bottomNote: 'Articles and business listings, sorted by topic.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
