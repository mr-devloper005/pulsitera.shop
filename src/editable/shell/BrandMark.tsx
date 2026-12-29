/** Site logo mark. Keep the artwork in sync with public/favicon.svg. */
export function BrandMark({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#1f5148" />
      <path d="M9 35h11l7-17 10 29 7-18 3 6h8" fill="none" stroke="#efe3af" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
