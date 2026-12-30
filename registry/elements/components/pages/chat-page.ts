import { html } from 'lit'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { icon } from '@/elements/lib/icon'
import { CHAT as C, CHAT_RIBBON, RAIL } from '@/lib/pages/app'
import '@/elements/components/product/app-rail'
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
		return html`<div data-ds="chat-page" data-surface="product" class="flex h-200 w-full overflow-hidden bg-surface text-fg">
			<init-app-rail .items=${RAIL} current="chat" class="max-md:hidden">${RAIL.map((i) => html`<span slot=${`icon-${i.id}`} class="flex">${icon(ICONS[i.id]!, { size: 16, attrs: HIDDEN })}</span>`)}</init-app-rail>
			<aside class="flex w-60 shrink-0 flex-col border-r border-edge max-lg:hidden">
				<div class="flex h-header shrink-0 items-center border-b border-edge px-4 type-ui-strong">${C.title}</div>
				<div class="flex flex-col gap-3 p-2">
					<init-input-group size="sm" aria-label=${C.find} placeholder=${C.find}><span slot="start" class="flex">${icon(MagnifyingGlass, { size: 14, attrs: HIDDEN })}</span><init-kbd slot="end">/</init-kbd></init-input-group>
					<ul role="list" class="flex flex-col">${C.recent.map((r) => html`<li><a href="#chat" class="flex h-row items-center px-2 type-ui text-fg-soft transition-[background-color,color] duration-160 ease-out hover:bg-action-ghost-hover hover:text-fg"><span class="truncate">${r}</span></a></li>`)}</ul>
				</div>
			</aside>
			<div class="relative isolate flex min-w-0 flex-1 flex-col">
				<init-ribbon .points=${CHAT_RIBBON} grain="false" class="-z-1 opacity-35"></init-ribbon>
				<init-page-header heading=${C.title}></init-page-header>
				<main class="mx-auto flex w-full max-w-140 flex-1 flex-col items-center justify-center gap-6 p-5 text-center">
					<init-logo variant="mark" height="36" aria-label=""></init-logo>
					<div class="flex flex-col gap-2"><h2 class="type-heading-1">${C.head}</h2><p class="type-body text-fg-soft">${C.text}</p></div>
					<init-composer><init-button size="sm" variant="ghost" icon aria-label="Add a file">${icon(Plus, { size: 14, attrs: HIDDEN })}</init-button></init-composer>
					<div class="flex flex-wrap justify-center gap-2">${C.starters.map((s) => html`<init-button size="sm" variant="secondary">${s}</init-button>`)}</div>
				</main>
			</div>
		</div>`
	}
}

define('chat-page', ChatPage)
