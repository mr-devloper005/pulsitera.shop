import { Syne } from 'next/font/google'

// next/font downloads Syne at build time and serves it from this site. A Google
// Fonts @import would be blocked by the Content-Security-Policy in next.config.mjs.
export const syne = Syne({ subsets: ['latin'], display: 'swap', variable: '--font-syne' })
