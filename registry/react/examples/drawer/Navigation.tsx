'use client'
import { useState } from 'react'
import { BookmarkSimpleIcon, BuildingsIcon, GearSixIcon, ListIcon, MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Drawer } from '@/react/components/ui/Drawer'
const pages = [
  { label: 'Work', icon: MagnifyingGlassIcon },
  { label: 'Runbooks', icon: BookmarkSimpleIcon },
  { label: 'People', icon: BuildingsIcon },
  { label: 'Settings', icon: GearSixIcon },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState('Work')
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3">
      <Button variant="secondary" icon aria-label="Open menu" onClick={() => setOpen(true)}><ListIcon size={16} aria-hidden="true" /></Button>
      <p className="type-caption text-fg-muted" aria-live="polite">On {page}.</p>
      <Drawer open={open} onOpenChange={setOpen} title="Init" side="left">
        <nav className="flex flex-col gap-1" aria-label="Pages">
          {pages.map(({ label, icon: Icon }) => (
            <a key={label} href="#" aria-current={page === label ? 'page' : undefined} className="rounded-control flex h-10 items-center gap-3 px-3 type-ui text-fg-soft outline-none transition-[background-color,color] duration-160 ease-standard hover:bg-action-ghost-hover hover:text-fg focus-visible:bg-action-ghost-hover aria-[current=page]:bg-action-ghost-hover aria-[current=page]:text-fg" onClick={(e) => { e.preventDefault(); setPage(label); setOpen(false) }}>
              <Icon size={16} aria-hidden="true" />{label}
            </a>
          ))}
        </nav>
      </Drawer>
    </div>
  )
}
