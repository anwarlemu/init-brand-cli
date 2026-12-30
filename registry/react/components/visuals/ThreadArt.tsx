'use client'
import { useEffect, useRef } from 'react'
import { mountThreadArt, type ThreadArtKind } from '@/lib/thread-art'
import type { ThreadPart } from '@/lib/threads'
import { cn } from '@/react/lib/cn'

export interface ThreadArtProps {
  /** lock, key, laptop, licenses or servers (objects); voice, field or peak (waves); curl (the closing stamp's threads); or your own parts. */
  art: ThreadArtKind | ThreadPart[]
  /** Turn the object by this many radians from its usual side. */
  turn?: number
  /** Hold still. */
  still?: boolean
  /** Set the size here. The lines take the text color; the faces take the paper-* color. */
  className?: string
}

export function ThreadArt({ art, turn = 0, still = false, className }: ThreadArtProps) {
  const canvas = useRef<HTMLCanvasElement | null>(null)
  const key = JSON.stringify(art)
  useEffect(() => {
    if (!canvas.current) return
    return mountThreadArt(canvas.current, { art: JSON.parse(key) as ThreadArtKind | ThreadPart[], turn, still })
  }, [key, turn, still])
  return <canvas data-ds="thread-art" ref={canvas} aria-hidden="true" className={cn('pointer-events-none block size-full', className)} />
}

export default ThreadArt
