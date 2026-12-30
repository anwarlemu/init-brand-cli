'use client'
import { XIcon } from '@phosphor-icons/react/ssr'
import { useRef, type ReactNode } from 'react'
import { useControllable } from '@/react/hooks/useControllable'
import { useSheet } from '@/react/hooks/useSheet'

export type SheetSide = 'right' | 'left' | 'top' | 'bottom'

export interface SheetProps {
  /** The title, and the panel's name. */
  title: string
  /** A line under the title. */
  description?: string
  /** The edge it comes from. */
  side?: SheetSide
  /** Whether it is showing (with onOpenChange). */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Buttons at the foot. */
  foot?: ReactNode
  /** The body. */
  children?: ReactNode
}

export function Sheet({ title, description, side = 'right', open: given, defaultOpen = false, onOpenChange, foot, children }: SheetProps) {
  const [open, setOpen] = useControllable(given, defaultOpen, onOpenChange)
  const dialog = useRef<HTMLDialogElement | null>(null)
  const { shown, onCancel, onClick } = useSheet(dialog, open, setOpen)
  return (
    <dialog data-ds="sheet" ref={dialog} className="ds-sheet" data-side={side} data-shown={shown || undefined} aria-label={title} tabIndex={-1} onCancel={onCancel} onClick={onClick}>
      <style href="ds-sheet" precedence="ds">{css}</style>
      <div className="flex shrink-0 items-start gap-4 px-6 pt-6 pb-4">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h2 className="type-heading-4 text-fg">{title}</h2>
          {description && <p className="type-ui text-fg-muted">{description}</p>}
        </div>
        <button type="button" className="rounded-control -mt-1.5 -mr-2 inline-flex size-control-sm shrink-0 cursor-pointer items-center justify-center text-fg-muted transition-[background-color,color] duration-160 ease-standard hover:bg-action-ghost-hover hover:text-fg max-md:size-control-touch" aria-label="Close" onClick={() => setOpen(false)}><XIcon size={16} aria-hidden="true" /></button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-6 fade-y" data-sheet-body="">
        {children}
      </div>
      {foot && <div className="flex shrink-0 justify-end gap-2 border-t border-edge px-6 py-4">{foot}</div>}
    </dialog>
  )
}

export default Sheet

const css = `
.ds-sheet { position: fixed; margin: 0; padding: 0; max-width: none; max-height: none; border: 0 solid var(--ds-color-edge-strong); background: var(--ds-color-surface-sheet); backdrop-filter: var(--ds-frost-raised); color: var(--ds-color-fg); font-family: var(--ds-font-text); font-size: var(--ds-text-ui); line-height: var(--ds-text-ui-leading); transition: transform var(--ds-duration-enter) var(--ds-easing-drawer), opacity var(--ds-duration-enter) var(--ds-easing-drawer); }
.ds-sheet[open] { display: flex; flex-direction: column; }
.ds-sheet:focus { outline: none; }
.ds-sheet[data-side="right"] { inset: 0 0 0 auto; width: min(24rem, 100vw); height: 100dvh; border-left-width: var(--ds-border-hairline); border-radius: var(--ds-radius-dialog) 0 0 var(--ds-radius-dialog); transform: translateX(100%); }
.ds-sheet[data-side="left"] { inset: 0 auto 0 0; width: min(24rem, 100vw); height: 100dvh; border-right-width: var(--ds-border-hairline); border-radius: 0 var(--ds-radius-dialog) var(--ds-radius-dialog) 0; transform: translateX(-100%); }
.ds-sheet[data-side="top"] { inset: 0 0 auto 0; width: 100vw; max-height: 100dvh; border-bottom-width: var(--ds-border-hairline); border-radius: 0 0 var(--ds-radius-dialog) var(--ds-radius-dialog); transform: translateY(-100%); }
.ds-sheet[data-side="bottom"] { inset: auto 0 0 0; width: 100vw; max-height: 100dvh; border-top-width: var(--ds-border-hairline); border-radius: var(--ds-radius-dialog) var(--ds-radius-dialog) 0 0; transform: translateY(100%); }
.ds-sheet[data-shown] { transform: none; transition-duration: var(--ds-duration-entrance); }
.ds-sheet::backdrop { background: var(--ds-color-scrim); opacity: 0; transition: opacity var(--ds-duration-enter) var(--ds-easing-standard); }
.ds-sheet[data-shown]::backdrop { opacity: 1; transition-duration: var(--ds-duration-entrance); }
@media (prefers-reduced-motion: reduce) {
  .ds-sheet[data-side] { transform: none; opacity: 0; }
  .ds-sheet[data-side][data-shown] { opacity: 1; }
}
`
