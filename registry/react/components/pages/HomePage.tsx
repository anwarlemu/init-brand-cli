import { HOME as H } from '@/lib/pages/home'
import { Button } from '@/react/components/ui/Button'
import { Checkbox } from '@/react/components/ui/Checkbox'
import { AppWindow } from '@/react/components/product/AppWindow'
import { ChatMessage } from '@/react/components/product/ChatMessage'
import { DecisionCard } from '@/react/components/product/DecisionCard'
import { StatusBadge } from '@/react/components/product/StatusBadge'
import { CauseFigure } from '@/react/components/site/CauseFigure'
import { CoverStamp } from '@/react/components/site/CoverStamp'
import { Feature } from '@/react/components/site/Feature'
import { Hero } from '@/react/components/site/Hero'
import { SectionHead } from '@/react/components/site/SectionHead'
import { SignupForm } from '@/react/components/site/SignupForm'
import { SiteFooter } from '@/react/components/site/SiteFooter'
import { TrustPanel } from '@/react/components/site/TrustPanel'
import { Ribbon } from '@/react/components/visuals/Ribbon'
import { StampRow } from '@/react/components/visuals/StampRow'

const WRAP = 'relative z-1 mx-auto w-full max-w-(--ds-layout-page) px-(--ds-layout-gutter)'

export function HomePage() {
  return (
    <div data-ds="home-page" className="relative isolate w-full overflow-hidden bg-surface text-fg">
      <Ribbon route="page" />
      <div data-ribbon="-0.14 -0.1 1, 0.2 0.06 1, 0.52 0.27 1, 0.8 0.6 1, 0.92 0.98 1" className="bg-lead">
        <Hero clear logo ribbon={false} title={H.hero.title} text={H.hero.text} actions={H.hero.actions} />
      </div>
      <section data-ribbon="0.88 0.45 1, 1 0.94 0.9" className="bg-dusk pt-(--ds-layout-section) pb-(--ds-layout-section)">
        <div className={WRAP}><SectionHead label={H.uses.label} title={H.uses.title} /></div>
        <div className="relative z-1 mx-auto mt-8 w-full max-w-(--ds-layout-page-wide) lg:px-10"><StampRow stamps={H.uses.stamps} /></div>
      </section>
      <section data-ground="day" data-ribbon="1.15 0.36 0.9" data-ribbon-day="0 1" className="bg-surface bg-dawn py-(--ds-layout-section)">
        <div className={WRAP}><SectionHead layout="split" label={H.cause.label} title={H.cause.title} text={H.cause.text} /><CauseFigure start={H.cause.start} end={H.cause.end} className="mt-8 lg:mt-12" /></div>
      </section>
      <section data-ground="day" data-ribbon="1 0.2 1, 0.4 0.42 1, 0.62 0.68 1, 1.1 0.95 1" data-ribbon-day="1" className="bg-day py-(--ds-layout-section)">
        <div className={`${WRAP} flex flex-col gap-(--ds-layout-section)`}>
          <Feature label={H.chat.label} title={H.chat.title} text={H.chat.text}>
            <AppWindow title={H.chat.window}>
              <ChatMessage from="person" name={H.chat.ask.name} time={H.chat.ask.time}>{H.chat.ask.text}</ChatMessage>
              <ChatMessage time={H.chat.reply.time}><p>{H.chat.reply.text}</p><Button size="sm">{H.chat.reply.action}</Button></ChatMessage>
            </AppWindow>
          </Feature>
          <Feature flip number={1} label={H.runbook.label} title={H.runbook.title} text={H.runbook.text}>
            <AppWindow title={H.runbook.window} end={<StatusBadge status="progress" label="Running" />}>
              <ol role="list" className="flex flex-col border border-edge">{H.runbook.steps.map((s, i) => <li key={s} className="border-b border-edge px-3 py-1 last:border-b-0"><Checkbox defaultChecked={i < 2}>{s}</Checkbox></li>)}</ol>
            </AppWindow>
          </Feature>
          <Feature number={2} label={H.change.label} title={H.change.title} text={H.change.text}>
            <AppWindow title={H.change.window}>
              <DecisionCard title={H.change.card}>
                <table className="w-full type-ui"><thead><tr>{H.change.head.map((h) => <th key={h} className="h-row pr-3 text-left type-caption text-fg-muted">{h}</th>)}</tr></thead><tbody>{H.change.rows.map((r) => <tr key={r[0]} className="border-t border-edge">{r.map((c, i) => <td key={i} className={i === 2 && c !== r[1] ? 'h-row pr-3 text-fg-danger' : i ? 'h-row pr-3 text-fg-soft' : 'h-row pr-3 text-fg'}>{c}</td>)}</tr>)}</tbody></table>
              </DecisionCard>
            </AppWindow>
          </Feature>
          <TrustPanel title={H.trust.title} text={H.trust.text} action={H.trust.action} seals={H.trust.seals} />
        </div>
      </section>
      <section id="join" data-ground="day" data-ribbon="0.72 0.5 1" data-ribbon-day="1 0.4" className="bg-evening py-(--ds-layout-section)">
        <div className={`${WRAP} grid items-center gap-16 lg:grid-cols-2`}>
          <div className="flex flex-col gap-10"><SectionHead title={H.join.title} text={H.join.text} /><SignupForm /></div>
          <div className="lg:justify-self-end lg:w-full"><StampRow layout="pile" stamps={H.join.stamps} /></div>
        </div>
      </section>
      <section data-ribbon="0.6 0.45 1, 0.6 0.62 0.8" className="bg-close py-(--ds-layout-section)">
        <div className={WRAP}><CoverStamp title={H.close.title} /></div>
      </section>
      <div className="relative bg-foot pt-10"><div className="relative z-1"><SiteFooter theme legal={H.footer.legal} links={H.footer.links} /></div></div>
    </div>
  )
}

export default HomePage
