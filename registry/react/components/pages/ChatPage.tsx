import { ChartLineIcon, ChatsIcon, GearSixIcon, ListChecksIcon, MagnifyingGlassIcon, NotePencilIcon, PlusIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'
import { CHAT as C, CHAT_RIBBON, RAIL } from '@/lib/pages/app'
import { AppRail } from '@/react/components/product/AppRail'
import { AppShell } from '@/react/components/product/AppShell'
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
    <div data-ds="chat-page" className="h-200 w-full">
      <AppShell rail={<AppRail items={RAIL.map((i) => ({ ...i, icon: ICONS[i.id as keyof typeof ICONS] }))} current="chat" />}>
        <aside className="flex w-75 shrink-0 flex-col border-r border-edge max-lg:hidden">
          <div className="flex h-header shrink-0 items-center gap-2.5 border-b border-edge px-5.5 type-ui-strong"><NotePencilIcon size={16} aria-hidden="true" />{C.title}</div>
          <div className="flex min-h-0 flex-1 flex-col gap-2 p-3 pt-4">
            <InputGroup aria-label={C.find} placeholder={C.find} start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} end={<Kbd>/</Kbd>} />
            <ul role="list" className="flex min-h-0 flex-1 flex-col gap-px overflow-y-auto fade-y">{C.recent.map((r) => <li key={r}><a href="#chat" className="flex h-9 items-center rounded-control px-2.5 type-ui text-fg -outline-offset-2 transition-[background-color] duration-160 ease-out hover:bg-action-ghost-hover"><span className="truncate">{r}</span></a></li>)}</ul>
          </div>
        </aside>
        <div className="relative isolate flex min-w-0 flex-1 flex-col">
          <Ribbon route={CHAT_RIBBON} grain={false} className="-z-1 opacity-(--ds-ribbon-strength)" />
          <PageHeader title={C.title} />
          <main className="mx-auto flex min-h-0 w-full max-w-177 flex-1 flex-col items-center justify-center gap-6 overflow-y-auto p-5 text-center">
            <Logo variant="mark" height={36} label="" />
            <div className="-mt-3 flex flex-col gap-2"><h2 className="type-heading-1">{C.head}</h2><p className="type-body-lg text-fg-soft">{C.text}</p></div>
            <Composer><Button size="sm" variant="ghost" icon aria-label="Add a file"><PlusIcon size={16} aria-hidden="true" /></Button></Composer>
            <div className="flex flex-wrap justify-center gap-2">{C.starters.map((s) => <a key={s} href="#chat" className="flex h-7.5 items-center rounded-pill border border-edge-strong px-3.5 type-ui text-fg-soft transition-[background-color,color] duration-160 ease-out hover:bg-action-ghost-hover hover:text-fg max-md:h-control-touch">{s}</a>)}</div>
          </main>
        </div>
      </AppShell>
    </div>
  )
}

export default ChatPage
