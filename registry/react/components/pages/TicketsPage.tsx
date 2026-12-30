'use client'
import { useState } from 'react'
import { CaretDownIcon, ChartLineIcon, ChatsIcon, GearSixIcon, ListChecksIcon, MagnifyingGlassIcon, PlusIcon, TicketIcon, TrayIcon } from '@phosphor-icons/react/ssr'
import { RAIL, TICKETS } from '@/lib/pages/app'
import { AppRail } from '@/react/components/product/AppRail'
import { AppShell } from '@/react/components/product/AppShell'
import { PageHeader } from '@/react/components/product/PageHeader'
import { SelectionBar } from '@/react/components/product/SelectionBar'
import { StatusBadge } from '@/react/components/product/StatusBadge'
import { Avatar } from '@/react/components/ui/Avatar'
import { Button } from '@/react/components/ui/Button'
import { Checkbox } from '@/react/components/ui/Checkbox'
import { InputGroup } from '@/react/components/ui/InputGroup'
import { Kbd } from '@/react/components/ui/Kbd'
import { Table } from '@/react/components/ui/Table'

const RAIL_ICONS = { chat: ChatsIcon, inbox: TrayIcon, tickets: TicketIcon, runbooks: ListChecksIcon, dashboards: ChartLineIcon, settings: GearSixIcon }
const ACTIONS = ['Change status', 'Assign', 'Change priority']
const HEAD = ['Ticket', 'Status', 'Priority', 'Created', 'Assignee']

export interface TicketsPageProps {
  /** The ids of the tickets selected at first. */
  defaultSelected?: string[]
}

export interface TicketsPageProps {
  /** The ids of the tickets selected at first. */
  defaultSelected?: string[]
}

export function TicketsPage({ defaultSelected = [] }: TicketsPageProps) {
  const [selected, setSelected] = useState(defaultSelected)
  const some = selected.length > 0
  const all = selected.length === TICKETS.length
  return (
    <div data-ds="tickets-page" className="h-200 w-full">
      <AppShell rail={<AppRail items={RAIL.map((i) => ({ ...i, icon: RAIL_ICONS[i.id as keyof typeof RAIL_ICONS] }))} current="tickets" />}>
        <div className="flex min-w-0 flex-1 flex-col">
          <PageHeader title="Tickets" ask="Ask about Tickets"><Button size="sm"><PlusIcon size={14} aria-hidden="true" />New ticket</Button></PageHeader>
          <main className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-7 pt-5 pb-16 fade-y max-md:px-4">
            <div className="flex flex-wrap items-center gap-2">
              <div className="w-64"><InputGroup aria-label="Find a ticket" placeholder="Find a ticket" start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} end={<Kbd>/</Kbd>} /></div>
              <Button size="sm" variant="secondary"><PlusIcon size={14} aria-hidden="true" />Filter</Button>
            </div>
            <Table label="Tickets">
              <thead><tr><th className="w-10"><Checkbox checked={all} indeterminate={some && !all} onCheckedChange={() => setSelected(all ? [] : TICKETS.map((t) => t.id))}><span className="sr-only">Select all tickets</span></Checkbox></th>{HEAD.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {TICKETS.map((t) => (
                  <tr key={t.id}>
                    <td className="w-10"><Checkbox checked={selected.includes(t.id)} onCheckedChange={(on) => setSelected((s) => (on ? [...s, t.id] : s.filter((id) => id !== t.id)))}><span className="sr-only">{`Select ${t.id}`}</span></Checkbox></td>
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
          <SelectionBar count={selected.length} label="Actions for the selected tickets" onClear={() => setSelected([])}>
            {ACTIONS.map((a) => <Button key={a} size="sm" variant="secondary">{a}<CaretDownIcon size={12} aria-hidden="true" /></Button>)}
          </SelectionBar>
        </div>
      </AppShell>
    </div>
  )
}

export default TicketsPage
