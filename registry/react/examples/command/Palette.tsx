'use client'
import { useState } from 'react'
import { BookmarkSimpleIcon, BuildingsIcon, CreditCardIcon, MagnifyingGlassIcon, UsersIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { CommandDialog } from '@/react/components/ui/CommandDialog'
import type { CommandGroup } from '@/react/components/ui/Command'
const groups: CommandGroup[] = [
  { heading: 'Go to', items: [
    { id: 'search', label: 'Search runbooks', icon: <MagnifyingGlassIcon size={16} />, shortcut: '/' },
    { id: 'message', label: 'New message', keywords: ['person', 'lead'], icon: <BuildingsIcon size={16} /> },
    { id: 'runbooks', label: 'Runbooks', icon: <BookmarkSimpleIcon size={16} /> },
  ] },
  { heading: 'Settings', items: [
    { id: 'billing', label: 'Billing', keywords: ['plan', 'invoice'], icon: <CreditCardIcon size={16} />, shortcut: '⌘B' },
    { id: 'team', label: 'Team', icon: <UsersIcon size={16} /> },
  ] },
]

export default function Palette() {
  const [open, setOpen] = useState(false)
  const [ran, setRan] = useState('')
  return (
    <div className="flex min-h-96 flex-col items-center justify-center gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}><MagnifyingGlassIcon size={16} aria-hidden="true" />Search Init<span className="type-caption text-fg-muted">⌘K</span></Button>
      <p className="type-caption text-fg-muted" aria-live="polite">{ran ? `Ran: ${ran}.` : 'Press Cmd+K anywhere on the page.'}</p>
      <CommandDialog open={open} onOpenChange={setOpen} groups={groups} onSelect={(item) => setRan(item.label)} />
    </div>
  )
}
