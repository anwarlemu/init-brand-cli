import { html } from 'lit'
import { ifDefined } from 'lit/directives/if-defined.js'
import { DsElement, define, HostLayoutController } from '@/elements/lib/element'
import { ThemeController } from '@/elements/lib/theme'
import { HOME as H } from '@/lib/pages/home'
import '@/elements/components/ui/button'
import '@/elements/components/ui/checkbox'
import '@/elements/components/product/app-window'
import '@/elements/components/product/chat-message'
import '@/elements/components/product/decision-card'
import '@/elements/components/product/status-badge'
import '@/elements/components/site/cause-figure'
import '@/elements/components/site/cover-stamp'
import '@/elements/components/site/feature'
import '@/elements/components/site/section-head'
import '@/elements/components/site/hero'
import '@/elements/components/site/signup-form'
import '@/elements/components/site/site-footer'
import '@/elements/components/site/trust-panel'
import '@/elements/components/visuals/ribbon'
import '@/elements/components/visuals/stamp-row'
import styles from 'virtual:tw'

const WRAP = 'relative z-1 mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'

/**
 * @summary The home page: the ribbon runs behind every section, from night to day and back.
 */
export class HomePage extends DsElement {
	static styles = [DsElement.styles, styles]
	protected readonly layout = new HostLayoutController(this, () => this.renderRoot.querySelector<HTMLElement>('[data-ds="home-page"]'))

	protected readonly theme = new ThemeController(this)

	render() {
		return html`<div data-ds="home-page" data-theme=${ifDefined(this.theme.value)} class="relative isolate w-full overflow-hidden bg-surface text-fg">
			<init-ribbon route="page"></init-ribbon>
			<div data-ribbon="-0.14 -0.1 1, 0.2 0.06 1, 0.52 0.27 1, 0.8 0.6 1, 0.92 0.98 1" class="bg-lead">
				<init-hero clear logo ribbon="none" heading=${H.hero.title} text=${H.hero.text} .actions=${H.hero.actions}></init-hero>
			</div>
			<section data-ribbon="0.88 0.45 1, 1 0.94 0.9" class="bg-dusk pt-(--ds-layout-section) pb-(--ds-layout-section)">
				<div class=${WRAP}><init-section-head label=${H.uses.label} heading=${H.uses.title}></init-section-head></div>
				<div class="relative z-1 mx-auto mt-8 w-full max-w-(--ds-layout-page-wide) lg:px-10"><init-stamp-row .stamps=${H.uses.stamps}></init-stamp-row></div>
			</section>
			<section data-ground="day" data-ribbon="1.15 0.36 0.9" data-ribbon-day="0 1" class="bg-surface bg-dawn py-(--ds-layout-section)">
				<div class=${WRAP}><init-section-head layout="split" label=${H.cause.label} heading=${H.cause.title} text=${H.cause.text}></init-section-head><init-cause-figure start=${H.cause.start} end=${H.cause.end} class="mt-8 lg:mt-12"></init-cause-figure></div>
			</section>
			<section data-ground="day" data-ribbon="1 0.2 1, 0.4 0.42 1, 0.62 0.68 1, 1.1 0.95 1" data-ribbon-day="1" class="bg-day py-(--ds-layout-section)">
				<div class=${`${WRAP} flex flex-col gap-(--ds-layout-section)`}>
					<init-feature label=${H.chat.label} heading=${H.chat.title} text=${H.chat.text}>
						<init-app-window heading=${H.chat.window}>
							<init-chat-message from="person" name=${H.chat.ask.name} time=${H.chat.ask.time}>${H.chat.ask.text}</init-chat-message>
							<init-chat-message time=${H.chat.reply.time}><p>${H.chat.reply.text}</p><init-button size="sm">${H.chat.reply.action}</init-button></init-chat-message>
						</init-app-window>
					</init-feature>
					<init-feature flip number="1" label=${H.runbook.label} heading=${H.runbook.title} text=${H.runbook.text}>
						<init-app-window heading=${H.runbook.window}><init-status-badge slot="end" status="progress" label="Running"></init-status-badge>
							<ol role="list" class="flex flex-col border border-edge">${H.runbook.steps.map((s, i) => html`<li class="border-b border-edge px-3 py-1 last:border-b-0"><init-checkbox ?checked=${i < 2}>${s}</init-checkbox></li>`)}</ol>
						</init-app-window>
					</init-feature>
					<init-feature number="2" label=${H.change.label} heading=${H.change.title} text=${H.change.text}>
						<init-app-window heading=${H.change.window}>
							<init-decision-card heading=${H.change.card}>
								<table class="w-full type-ui"><thead><tr>${H.change.head.map((h) => html`<th class="h-row pr-3 text-left type-caption text-fg-muted">${h}</th>`)}</tr></thead><tbody>${H.change.rows.map((r) => html`<tr class="border-t border-edge">${r.map((c, i) => html`<td class=${i === 2 && c !== r[1] ? 'h-row pr-3 text-fg-danger' : i ? 'h-row pr-3 text-fg-soft' : 'h-row pr-3 text-fg'}>${c}</td>`)}</tr>`)}</tbody></table>
							</init-decision-card>
						</init-app-window>
					</init-feature>
					<init-trust-panel heading=${H.trust.title} text=${H.trust.text} .action=${H.trust.action} .seals=${H.trust.seals}></init-trust-panel>
				</div>
			</section>
			<section id="join" data-ground="day" data-ribbon="0.72 0.5 1" data-ribbon-day="1 0.4" class="bg-evening py-(--ds-layout-section)">
				<div class=${`${WRAP} grid items-center gap-16 lg:grid-cols-2`}>
					<div class="flex flex-col gap-10"><init-section-head heading=${H.join.title} text=${H.join.text}></init-section-head><init-signup-form></init-signup-form></div>
					<div class="lg:justify-self-end lg:w-full"><init-stamp-row layout="pile" .stamps=${H.join.stamps}></init-stamp-row></div>
				</div>
			</section>
			<section data-ribbon="0.6 0.45 1, 0.6 0.62 0.8" class="bg-close py-(--ds-layout-section)">
				<div class=${WRAP}><init-cover-stamp heading=${H.close.title}></init-cover-stamp></div>
			</section>
			<div class="relative bg-foot pt-10"><div class="relative z-1"><init-site-footer theme legal=${H.footer.legal} .links=${H.footer.links}></init-site-footer></div></div>
		</div>`
	}
}

define('home-page', HomePage)
