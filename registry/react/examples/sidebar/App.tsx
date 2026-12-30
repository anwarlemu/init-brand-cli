'use client'
import { Fragment, useState } from 'react'
import { BookmarkSimpleIcon, CompassIcon, FolderIcon, GearSixIcon, MagnifyingGlassIcon, TicketIcon, UsersIcon } from '@phosphor-icons/react/ssr'
import { Logo } from '@/react/components/visuals/Logo'
import { Sidebar } from '@/react/components/ui/Sidebar'
import { SidebarLabel } from '@/react/components/ui/SidebarLabel'
import { SidebarLink } from '@/react/components/ui/SidebarLink'
const groups = [
  { label: 'Team', links: [{ label: 'Search', icon: MagnifyingGlassIcon }, { label: 'Work', icon: CompassIcon }, { label: 'Tickets', icon: TicketIcon, status: '12' }, { label: 'Team', icon: UsersIcon, status: '8' }] },
  { label: 'Runbooks', links: [{ label: 'New hire setup', icon: FolderIcon, status: '24' }, { label: 'Laptop checks', icon: FolderIcon, status: '9' }, { label: 'Saved', icon: BookmarkSimpleIcon }] },
]

export default function App() {
  const [picked, setPicked] = useState('Search')
  return (
    <div className="flex h-120 overflow-hidden rounded-container border border-edge">
      <Sidebar
        label="App"
        collapsible
        head={<Logo height={20} />}
        foot={(
          <div className="flex flex-col gap-0.5">
            <SidebarLink href="#" icon={GearSixIcon} onClick={(e) => e.preventDefault()}>Settings</SidebarLink>
            <div className="flex flex-col px-3 pt-2">
              <span className="type-ui-strong text-fg">Acme</span>
              <span className="type-caption text-fg-muted">IT team</span>
            </div>
          </div>
        )}
      >
        {groups.map((group) => (
          <Fragment key={group.label}>
            <SidebarLabel>{group.label}</SidebarLabel>
            {group.links.map((link: { label: string, icon: typeof MagnifyingGlassIcon, status?: string }) => (
              <SidebarLink key={link.label} href="#" icon={link.icon} status={link.status} active={picked === link.label} onClick={(e) => { e.preventDefault(); setPicked(link.label) }}>{link.label}</SidebarLink>
            ))}
          </Fragment>
        ))}
      </Sidebar>
      <div className="hidden min-w-0 flex-1 flex-col gap-2 p-8 md:flex">
        <h2 className="type-heading-3 text-fg">{picked}</h2>
        <p className="type-ui text-fg-muted">The AI coworker for IT.</p>
      </div>
    </div>
  )
}
