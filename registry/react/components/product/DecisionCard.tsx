import type { ReactNode } from 'react'
import { Button } from '@/react/components/ui/Button'
import { StatusBadge } from '@/react/components/product/StatusBadge'
import type { Status } from '@/lib/status'
import { cn } from '@/react/lib/cn'

export interface DecisionCardProps {
  /** What will change. */
  title: string
  /** waiting (until someone decides), done or failed. */
  status?: Status
  /** The status's word, when it is not its own. */
  statusLabel?: string
  /** What the change affects: rows, a table, a line of text. */
  children?: ReactNode
  /** The words of the two buttons. */
  approve?: string
  deny?: string
  onApprove?: () => void
  onDeny?: () => void
  className?: string
}

export function DecisionCard({ title, status = 'waiting', statusLabel = status === 'waiting' ? 'Waiting on you' : undefined, children, approve = 'Apply', deny = 'Deny', onApprove, onDeny, className }: DecisionCardProps) {
  const open = status === 'waiting'
  return (
    <section data-ds="decision-card" className={cn('relative plate-container flex w-full flex-col gap-4 p-4 text-fg', open ? 'rim-edge-caution' : 'rim-edge-strong', className)}>
      <header className="flex flex-wrap items-center justify-between gap-2 pr-4">
        <h3 className="type-heading-4">{title}</h3>
        <StatusBadge status={status} label={statusLabel} />
      </header>
      {children}
      {open && <footer className="flex justify-end gap-2"><Button size="sm" variant="secondary" onClick={onDeny}>{deny}</Button><Button size="sm" onClick={onApprove}>{approve}</Button></footer>}
    </section>
  )
}

export default DecisionCard
