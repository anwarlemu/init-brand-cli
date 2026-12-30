'use client'
import { useState } from 'react'
import { ArrowSquareOutIcon, BookmarkSimpleIcon, CopyIcon, ImageIcon, TrashIcon } from '@phosphor-icons/react/ssr'
import { ContextMenu } from '@/react/components/ui/ContextMenu'
import { MenuItem } from '@/react/components/ui/MenuItem'
import { MenuLabel } from '@/react/components/ui/MenuLabel'
import { MenuSeparator } from '@/react/components/ui/MenuSeparator'
const runs = [
  { id: 'sc_8f2k1', title: 'VPN access, New hire setup', format: 'Run log' },
  { id: 'sc_3m9q7', title: 'Disk space, Laptop checks', format: 'Check' },
  { id: 'sc_5t0x2', title: 'Unused seats, License cleanup', format: 'Run log' },
]

export default function Runbook() {
  const [picked, setPicked] = useState<string>()
  const [last, setLast] = useState('')
  const run = runs.find((c) => c.id === picked)
  const act = (what: string) => () => setLast(`${what}: ${run?.title ?? ''}`)
  return (
    <div className="min-h-80 w-full max-w-120">
      <ContextMenu
        label="Run"
        onOpen={setPicked}
        menu={(
          <>
            <MenuLabel><span className="truncate">{run?.format}</span></MenuLabel>
            <MenuItem onSelect={act('Opened')}><ArrowSquareOutIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Open</MenuItem>
            <MenuItem onSelect={act('Copied link')}><CopyIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Copy link</MenuItem>
            <MenuItem onSelect={act('Saved')}><BookmarkSimpleIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Move to another runbook</MenuItem>
            <MenuSeparator />
            <MenuItem danger onSelect={act('Removed')}><TrashIcon size={16} className="shrink-0" aria-hidden="true" />Remove from runbook</MenuItem>
          </>
        )}
      >
        <ul className="flex flex-col gap-1">
          {runs.map((c) => (
            <li key={c.id} data-context={c.id} tabIndex={0} className="flex h-row items-center gap-3 rounded-control px-3 outline-none transition-[background-color] duration-160 ease-standard hover:bg-surface-raised focus-visible:bg-surface-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-edge-focus">
              <ImageIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate type-ui">{c.title}</span>
              <span className="type-caption text-fg-muted max-sm:hidden">{c.format}</span>
            </li>
          ))}
        </ul>
      </ContextMenu>
      <p className="mt-3 type-caption text-fg-muted" aria-live="polite">{last || 'Right-click a run, or focus it and press Shift+F10.'}</p>
    </div>
  )
}
