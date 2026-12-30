import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { CHAT as C, CHAT_RIBBON, RAIL } from '@/lib/pages/app'
import '@/elements/components/product/app-rail'
import '@/elements/components/product/app-shell'
import '@/elements/components/product/composer'
import '@/elements/components/product/page-header'
import '@/elements/components/ui/button'
import '@/elements/components/ui/input-group'
import '@/elements/components/ui/kbd'
import '@/elements/components/visuals/logo'
import '@/elements/components/visuals/ribbon'
import ChartLine from 'virtual:icon/chart-line'
import Chats from 'virtual:icon/chats'
import GearSix from 'virtual:icon/gear-six'
import ListChecks from 'virtual:icon/list-checks'
import MagnifyingGlass from 'virtual:icon/magnifying-glass'
import NotePencil from 'virtual:icon/note-pencil'
import Plus from 'virtual:icon/plus'
import Ticket from 'virtual:icon/ticket'
import Tray from 'virtual:icon/tray'
import styles from 'virtual:tw'

const ICONS: Record<string, string> = { chat: Chats, inbox: Tray, tickets: Ticket, runbooks: ListChecks, dashboards: ChartLine, settings: GearSix }
const HIDDEN = { 'aria-hidden': 'true' }

/**
 * @summary The app's first page: start a chat with Init.
 */
export class ChatPage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="chat-page"]'))

	render() {
		return html`<div data-ds="chat-page" class="h-200 w-full"><init-app-shell>
			<init-app-rail slot="rail" .items=${RAIL} current="chat">${RAIL.map((i) => html`<span slot=${`icon-${i.id}`} class="flex">${icon(ICONS[i.id]!, { size: 20, attrs: HIDDEN })}</span>`)}</init-app-rail>
			<aside class="flex w-75 shrink-0 flex-col border-r border-edge max-lg:hidden">
				<div class="flex h-header shrink-0 items-center gap-2.5 border-b border-edge px-5.5 type-ui-strong">${icon(NotePencil, { size: 16, attrs: HIDDEN })}${C.title}</div>
				<div class="flex min-h-0 flex-1 flex-col gap-2 p-3 pt-4">
					<init-input-group aria-label=${C.find} placeholder=${C.find}><span slot="start" class="flex">${icon(MagnifyingGlass, { size: 16, attrs: HIDDEN })}</span><init-kbd slot="end">/</init-kbd></init-input-group>
					<ul role="list" class="flex min-h-0 flex-1 flex-col gap-px overflow-y-auto fade-y">${C.recent.map((r) => html`<li><a href="#chat" class="flex h-9 items-center rounded-control px-2.5 type-ui text-fg -outline-offset-2 transition-[background-color] duration-160 ease-out hover:bg-action-ghost-hover"><span class="truncate">${r}</span></a></li>`)}</ul>
				</div>
			</aside>
			<div class="relative isolate flex min-w-0 flex-1 flex-col">
				<init-ribbon .points=${CHAT_RIBBON} grain="false" class="-z-1 opacity-(--ds-ribbon-strength)"></init-ribbon>
				<init-page-header heading=${C.title}></init-page-header>
				<main class="mx-auto flex min-h-0 w-full max-w-177 flex-1 flex-col items-center justify-center gap-6 overflow-y-auto p-5 text-center">
					<init-logo variant="mark" height="36" aria-label=""></init-logo>
					<div class="-mt-3 flex flex-col gap-2"><h2 class="type-heading-1">${C.head}</h2><p class="type-body-lg text-fg-soft">${C.text}</p></div>
					<init-composer><init-button size="sm" variant="ghost" icon aria-label="Add a file">${icon(Plus, { size: 16, attrs: HIDDEN })}</init-button></init-composer>
					<div class="flex flex-wrap justify-center gap-2">${C.starters.map((s) => html`<a href="#chat" class="flex h-7.5 items-center rounded-pill border border-edge-strong px-3.5 type-ui text-fg-soft transition-[background-color,color] duration-160 ease-out hover:bg-action-ghost-hover hover:text-fg max-md:h-control-touch">${s}</a>`)}</div>
				</main>
			</div>
		</init-app-shell></div>`
	}
}

define('chat-page', ChatPage)
