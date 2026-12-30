import { ChartLineIcon, ChatsIcon, GearSixIcon, ListChecksIcon, MagnifyingGlassIcon, PlusIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'
import { CHAT as C, CHAT_RIBBON, RAIL } from '@/lib/pages/app'
import { AppRail } from '@/react/components/product/AppRail'
import { Composer } from '@/react/components/product/Composer'
import { PageHeader } from '@/react/components/product/PageHeader'
import { Button } from '@/react/components/ui/Button'
import { InputGroup } from '@/react/components/ui/InputGroup'
import { Kbd } from '@/react/components/ui/Kbd'
import { Logo } from '@/react/components/visuals/Logo'
import { Ribbon } from '@/react/components/visuals/Ribbon'

const ICONS = { chat: ChatsIcon, inbox: TrayIcon, tickets: TicketIcon, runbooks: ListChecksIcon, dashboards: ChartLineIcon, settings: GearSixIcon }

export function ChatPage() {
  return (
    <div data-ds="chat-page" data-surface="product" className="flex h-200 w-full overflow-hidden bg-surface text-fg">
      <AppRail items={RAIL.map((i) => ({ ...i, icon: ICONS[i.id as keyof typeof ICONS] }))} current="chat" className="max-md:hidden" />
      <aside className="flex w-60 shrink-0 flex-col border-r border-edge max-lg:hidden">
        <div className="flex h-header shrink-0 items-center border-b border-edge px-4 type-ui-strong">{C.title}</div>
        <div className="flex flex-col gap-3 p-2">
          <InputGroup size="sm" aria-label={C.find} placeholder={C.find} start={<MagnifyingGlassIcon size={14} aria-hidden="true" />} end={<Kbd>/</Kbd>} />
          <ul role="list" className="flex flex-col">{C.recent.map((r) => <li key={r}><a href="#chat" className="flex h-row items-center px-2 type-ui text-fg-soft transition-[background-color,color] duration-160 ease-out hover:bg-action-ghost-hover hover:text-fg"><span className="truncate">{r}</span></a></li>)}</ul>
        </div>
      </aside>
      <div className="relative isolate flex min-w-0 flex-1 flex-col">
        <Ribbon route={CHAT_RIBBON} grain={false} className="-z-1 opacity-35" />
        <PageHeader title={C.title} />
        <main className="mx-auto flex w-full max-w-140 flex-1 flex-col items-center justify-center gap-6 p-5 text-center">
          <Logo variant="mark" height={36} label="" />
          <div className="flex flex-col gap-2"><h2 className="type-heading-1">{C.head}</h2><p className="type-body text-fg-soft">{C.text}</p></div>
          <Composer><Button size="sm" variant="ghost" icon aria-label="Add a file"><PlusIcon size={14} aria-hidden="true" /></Button></Composer>
          <div className="flex flex-wrap justify-center gap-2">{C.starters.map((s) => <Button key={s} size="sm" variant="secondary">{s}</Button>)}</div>
        </main>
      </div>
    </div>
  )
}

export default ChatPage
