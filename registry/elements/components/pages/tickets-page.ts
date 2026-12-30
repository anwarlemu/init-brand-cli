import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { RAIL, TICKETS } from '@/lib/pages/app'
import '@/elements/components/product/app-rail'
import '@/elements/components/product/page-header'
import '@/elements/components/product/status-badge'
import '@/elements/components/ui/avatar'
import '@/elements/components/ui/button'
import '@/elements/components/ui/input-group'
import '@/elements/components/ui/kbd'
import '@/elements/components/ui/table'
import ChartLine from 'virtual:icon/chart-line'
import Chats from 'virtual:icon/chats'
import GearSix from 'virtual:icon/gear-six'
import ListChecks from 'virtual:icon/list-checks'
import MagnifyingGlass from 'virtual:icon/magnifying-glass'
import Plus from 'virtual:icon/plus'
import Ticket from 'virtual:icon/ticket'
import Tray from 'virtual:icon/tray'
import styles from 'virtual:tw'

const ICONS: Record<string, string> = { chat: Chats, inbox: Tray, tickets: Ticket, runbooks: ListChecks, dashboards: ChartLine, settings: GearSix }
const HEAD = ['Ticket', 'Status', 'Priority', 'Created', 'Assignee']
const HIDDEN = { 'aria-hidden': 'true' }

/**
 * @summary The app's list of tickets.
 */
export class TicketsPage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="tickets-page"]'))

	render() {
		return html`<div data-ds="tickets-page" data-surface="product" class="flex h-200 w-full overflow-hidden bg-surface text-fg">
			<init-app-rail .items=${RAIL} current="tickets" class="max-md:hidden">${RAIL.map((i) => html`<span slot=${`icon-${i.id}`} class="flex">${icon(ICONS[i.id]!, { size: 16, attrs: HIDDEN })}</span>`)}</init-app-rail>
			<div class="flex min-w-0 flex-1 flex-col">
				<init-page-header heading="Tickets" ask="Ask about Tickets"><init-button size="sm">${icon(Plus, { size: 14, attrs: HIDDEN })}New ticket</init-button></init-page-header>
				<main class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5 fade-y">
					<div class="flex flex-wrap items-center gap-2">
						<div class="w-56"><init-input-group size="sm" aria-label="Find a ticket" placeholder="Find a ticket"><span slot="start" class="flex">${icon(MagnifyingGlass, { size: 14, attrs: HIDDEN })}</span><init-kbd slot="end">/</init-kbd></init-input-group></div>
						<init-button size="sm" variant="secondary">${icon(Plus, { size: 14, attrs: HIDDEN })}Filter</init-button>
					</div>
					<init-table label="Tickets">
						<table>
							<thead><tr>${HEAD.map((h) => html`<th>${h}</th>`)}</tr></thead>
							<tbody>${TICKETS.map((t) => html`<tr>
								<td><div class="flex items-center gap-6"><span class="w-14 shrink-0 font-code type-code text-fg-muted">${t.id}</span><span class="flex flex-col"><span class="type-ui-strong">${t.title}</span><span class="type-caption text-fg-muted">${t.from}</span></span></div></td>
								<td><init-status-badge status=${t.status}></init-status-badge></td>
								<td class="text-fg-soft">${t.priority}</td>
								<td class="text-fg-soft">${t.created}</td>
								<td>${t.assignee ? html`<span class="inline-flex items-center gap-2"><init-avatar name=${t.assignee} size="sm"></init-avatar>${t.assignee}</span>` : html`<span class="text-fg-muted">Unassigned</span>`}</td>
							</tr>`)}</tbody>
						</table>
					</init-table>
				</main>
			</div>
		</div>`
	}
}

define('tickets-page', TicketsPage)
