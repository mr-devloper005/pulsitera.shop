'use client'

import { useState } from 'react'
import Image from 'next/image'

const PLACEHOLDER = '/placeholder.svg'

type PostImageProps = {
  src?: string
  /** Rendered width at each breakpoint, so the browser downloads the right size. */
  sizes: string
  className?: string
  eager?: boolean
}

/**
 * Fills its positioned parent. Backend originals can be several megabytes, so
 * they go through the Next image optimizer. The optimizer gives up on slow
 * downloads, so a failure retries the original file, then shows the placeholder. Decorative: the post title is always beside it.
 */
export function PostImage({ src, sizes, className = '', eager = false }: PostImageProps) {
  const [attempt, setAttempt] = useState({ src, step: 0 })
  const step = attempt.src === src ? attempt.step : 0
  const current = src && step < 2 ? src : PLACEHOLDER
  return (
    <Image
      src={current}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      unoptimized={step === 1}
      onError={() => { if (step < 2) setAttempt({ src, step: step + 1 }) }}
      className={`object-cover ${className}`}
    />
  )
}
