import { ChartLineIcon, ChatsIcon, GearSixIcon, ListChecksIcon, MagnifyingGlassIcon, PlusIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'
import { RAIL, TICKETS } from '@/lib/pages/app'
import { AppRail } from '@/react/components/product/AppRail'
import { PageHeader } from '@/react/components/product/PageHeader'
import { StatusBadge } from '@/react/components/product/StatusBadge'
import { Avatar } from '@/react/components/ui/Avatar'
import { Button } from '@/react/components/ui/Button'
import { InputGroup } from '@/react/components/ui/InputGroup'
import { Kbd } from '@/react/components/ui/Kbd'
import { Table } from '@/react/components/ui/Table'

const RAIL_ICONS = { chat: ChatsIcon, inbox: TrayIcon, tickets: TicketIcon, runbooks: ListChecksIcon, dashboards: ChartLineIcon, settings: GearSixIcon }
const HEAD = ['Ticket', 'Status', 'Priority', 'Created', 'Assignee']

export function TicketsPage() {
  return (
    <div data-ds="tickets-page" data-surface="product" className="flex h-200 w-full overflow-hidden bg-surface text-fg">
      <AppRail items={RAIL.map((i) => ({ ...i, icon: RAIL_ICONS[i.id as keyof typeof RAIL_ICONS] }))} current="tickets" className="max-md:hidden" />
      <div className="flex min-w-0 flex-1 flex-col">
        <PageHeader title="Tickets" ask="Ask about Tickets"><Button size="sm"><PlusIcon size={14} aria-hidden="true" />New ticket</Button></PageHeader>
        <main className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5 fade-y">
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-56"><InputGroup size="sm" aria-label="Find a ticket" placeholder="Find a ticket" start={<MagnifyingGlassIcon size={14} aria-hidden="true" />} end={<Kbd>/</Kbd>} /></div>
            <Button size="sm" variant="secondary"><PlusIcon size={14} aria-hidden="true" />Filter</Button>
          </div>
          <Table label="Tickets">
            <thead><tr>{HEAD.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>
              {TICKETS.map((t) => (
                <tr key={t.id}>
                  <td><div className="flex items-center gap-6"><span className="w-14 shrink-0 font-code type-code text-fg-muted">{t.id}</span><span className="flex flex-col"><span className="type-ui-strong">{t.title}</span><span className="type-caption text-fg-muted">{t.from}</span></span></div></td>
                  <td><StatusBadge status={t.status} /></td>
                  <td className="text-fg-soft">{t.priority}</td>
                  <td className="text-fg-soft">{t.created}</td>
                  <td>{t.assignee ? <span className="inline-flex items-center gap-2"><Avatar name={t.assignee} size="sm" />{t.assignee}</span> : <span className="text-fg-muted">Unassigned</span>}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </main>
      </div>
    </div>
  )
}

export default TicketsPage
