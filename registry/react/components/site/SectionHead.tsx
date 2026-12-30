import { cn } from '@/react/lib/cn'

export interface SectionHeadProps {
  /** A word or two over the headline, in blue. */
  label?: string
  /** The headline. A line break in it shows from 768px up. */
  title: string
  /** The paragraph. */
  text?: string
  /** stack (the paragraph under the headline) or split (beside it). */
  layout?: 'stack' | 'split'
  /** The heading's level. */
  level?: 1 | 2 | 3
  className?: string
}

export function SectionHead({ label, title, text, layout = 'stack', level = 2, className }: SectionHeadProps) {
  const H = `h${level}` as 'h1' | 'h2' | 'h3'
  return (
    <header data-ds="section-head" className={cn('flex w-full flex-col gap-6', layout === 'split' && 'lg:flex-row lg:items-end lg:justify-between lg:gap-16', className)}>
      <div className="flex flex-col gap-4">
        {label && <p className="type-label text-fg-accent">{label}</p>}
        <H className="type-heading-1 text-fg md:whitespace-pre-line">{title}</H>
      </div>
      {text && <p className={cn('type-body text-pretty text-fg-soft', layout === 'split' ? 'max-w-115 lg:pb-3' : 'max-w-140')}>{text}</p>}
    </header>
  )
}

export default SectionHead
