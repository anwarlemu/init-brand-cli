import type { SiteAction, SiteLink } from '@/lib/site'
import { Button } from '@/react/components/ui/Button'
import { Logo } from '@/react/components/visuals/Logo'
import { cn } from '@/react/lib/cn'

export interface SiteHeaderProps {
  links?: SiteLink[]
  /** One or two buttons on the right. */
  actions?: SiteAction[]
  homeHref?: string
  /** solid (sticks to the top of the page) or clear (over the ribbon). */
  ground?: 'solid' | 'clear'
  className?: string
}

export function SiteHeader({ links = [], actions = [], homeHref = '/', ground = 'solid', className }: SiteHeaderProps) {
  return (
    <header data-ds="site-header" className={cn('w-full', ground === 'solid' ? 'sticky top-0 z-30 border-b border-edge bg-surface' : 'relative z-1', className)}>
      <div className="mx-auto flex h-header w-full max-w-(--ds-layout-page) items-center justify-between gap-6 px-(--ds-layout-gutter)">
        <a href={homeHref} aria-label="Init, home" className="flex h-control-touch items-center"><Logo height={28} /></a>
        <div className="flex items-center gap-8">
          {links.length > 0 && <nav aria-label="Main" className="hidden items-center gap-8 md:flex">{links.map((l) => <a key={l.label} href={l.href} className="type-ui text-fg-soft transition-[color] duration-160 ease-out hover:text-fg">{l.label}</a>)}</nav>}
          {actions.length > 0 && <div className="flex gap-2">{actions.map((a, i) => <Button key={a.label} href={a.href} size="sm" variant={a.variant ?? (i === actions.length - 1 ? 'primary' : 'secondary')} className={i < actions.length - 1 ? 'max-md:hidden' : undefined}>{a.label}</Button>)}</div>}
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
