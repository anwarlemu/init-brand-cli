'use client'
import { useEffect, useRef, useState } from 'react'
import { copyText } from '@/lib/code'
import { cn } from '@/react/lib/cn'

export interface CopyButtonProps {
  text: string
  label?: string
  copiedLabel?: string
  /** Its accessible name. */
  name?: string
  /** The element whose text is selected when copying is refused. */
  selectId?: string
  onCopy?: (text: string) => void
  className?: string
}

export const COPY_BUTTON =
  'rounded-control ds-copy relative inline-flex h-control-sm shrink-0 cursor-pointer items-center justify-center bg-transparent px-3 type-label text-fg-muted select-none transition-[background-color,color,scale] duration-(--ds-duration-micro) ease-out hover:bg-action-ghost-hover hover:text-fg active:scale-[0.97] motion-reduce:active:scale-100 before:absolute before:-inset-y-1 before:inset-x-0'

export function CopyButton({ text, label = 'Copy', copiedLabel = 'Copied', name = 'Copy code', selectId, onCopy, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    const ok = await copyText(text)
    if (!ok) {
      const target = selectId ? document.getElementById(selectId) : null
      if (target) window.getSelection()?.selectAllChildren(target)
      return
    }
    setCopied(true)
    onCopy?.(text)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <span data-ds="copy-button" className="contents">
      <style href="ds-copy-button" precedence="ds">{css}</style>
      <button type="button" aria-label={name} data-copied={copied || undefined} className={cn(COPY_BUTTON, className)} onClick={copy}>
        <span aria-hidden="true" className="grid justify-items-center">
          <span className="ds-copy-idle [grid-area:1/1]">{label}</span>
          <span className="ds-copy-done [grid-area:1/1]">{copiedLabel}</span>
        </span>
      </button>
      <span role="status" className="sr-only">{copied ? copiedLabel : ''}</span>
    </span>
  )
}

export default CopyButton

const css = `
.ds-copy-idle, .ds-copy-done { transition: opacity var(--ds-duration-micro) var(--ds-easing-out), transform var(--ds-duration-micro) var(--ds-easing-out); }
.ds-copy-done { opacity: 0; transform: translateY(var(--ds-space-xs)); }
.ds-copy[data-copied] .ds-copy-idle { opacity: 0; transform: translateY(calc(-1 * var(--ds-space-xs))); }
.ds-copy[data-copied] .ds-copy-done { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) {
  .ds-copy-done, .ds-copy[data-copied] .ds-copy-idle { transform: none; }
}
`
