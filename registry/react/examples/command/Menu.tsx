'use client'
import { useState } from 'react'
import { BookmarkSimpleIcon, BuildingsIcon, CreditCardIcon, MagnifyingGlassIcon, UsersIcon } from '@phosphor-icons/react/ssr'
import { Command, type CommandGroup } from '@/react/components/ui/Command'
const groups: CommandGroup[] = [
  { heading: 'Go to', items: [
    { id: 'search', label: 'Search runbooks', icon: <MagnifyingGlassIcon size={16} />, shortcut: '/' },
    { id: 'message', label: 'New message', keywords: ['person', 'lead'], icon: <BuildingsIcon size={16} /> },
    { id: 'runbooks', label: 'Runbooks', icon: <BookmarkSimpleIcon size={16} /> },
  ] },
  { heading: 'Runbooks', items: [
    { id: 'onboarding', label: 'New hire setup' },
    { id: 'dashboard', label: 'Laptop checks' },
  ] },
  { heading: 'Settings', items: [
    { id: 'billing', label: 'Billing', keywords: ['plan', 'invoice'], icon: <CreditCardIcon size={16} />, shortcut: '⌘B' },
    { id: 'team', label: 'Team', icon: <UsersIcon size={16} />, disabled: true },
  ] },
]

export default function Menu() {
  const [ran, setRan] = useState('')
  return (
    <div className="flex w-120 max-w-full flex-col gap-3">
      <Command groups={groups} label="Commands" placeholder="Type a command or search" onSelect={(item) => setRan(item.label)} />
      <p className="type-caption text-fg-muted" aria-live="polite">{ran ? `Ran: ${ran}.` : 'Team needs an admin.'}</p>
    </div>
  )
}
