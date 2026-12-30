import { AppRail } from '@/react/components/product/AppRail'
import { ChatsIcon, GearSixIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'

import { AppShell } from '@/react/components/product/AppShell'
import { PageHeader } from '@/react/components/product/PageHeader'
import { Button } from '@/react/components/ui/Button'
import { Card } from '@/react/components/ui/Card'

export default function Shell() {
  return (
    <div className="h-120">
      <AppShell rail={
        <AppRail current="tickets" items={[
          { id: 'chat', label: 'Chat', href: '#', icon: ChatsIcon },
          { id: 'inbox', label: 'Inbox', href: '#', icon: TrayIcon, badge: 12 },
          { id: 'tickets', label: 'Tickets', href: '#', icon: TicketIcon, badge: 2 },
          { id: 'settings', label: 'Settings', href: '#', icon: GearSixIcon },
        ]} />
      }>
        <div className="flex min-w-0 flex-1 flex-col">
          <PageHeader title="Tickets" ask="Ask about Tickets"><Button size="sm">New ticket</Button></PageHeader>
          <div className="p-7 max-md:p-4"><Card title="Nothing is waiting" description="New tickets show up here." /></div>
        </div>
      </AppShell>
    </div>
  )
}
