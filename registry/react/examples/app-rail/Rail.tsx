import { AppRail } from '@/react/components/product/AppRail'
import { ChatsIcon, GearSixIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'

export default function Rail() {
  return (
    <div className="h-120">
      <AppRail current="tickets" items={[
        { id: 'chat', label: 'Chat', href: '#', icon: ChatsIcon },
        { id: 'inbox', label: 'Inbox', href: '#', icon: TrayIcon, badge: 12 },
        { id: 'tickets', label: 'Tickets', href: '#', icon: TicketIcon, badge: 2 },
        { id: 'settings', label: 'Settings', href: '#', icon: GearSixIcon },
      ]} />
    </div>
  )
}
