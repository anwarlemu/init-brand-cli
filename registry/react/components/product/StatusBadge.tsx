import { STATUS, type Status } from '@/lib/status'
import { cn } from '@/react/lib/cn'

export interface StatusBadgeProps {
  /** open, progress, waiting, done, failed or off. */
  status: Status
  /** The word, when it is not the status's own. */
  label?: string
  className?: string
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const s = STATUS[status] ?? STATUS.open
  return (
    <span data-ds="status-badge" className={cn('inline-flex items-center gap-1.5 align-middle type-ui whitespace-nowrap text-fg-soft', className)}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true" className={cn('shrink-0', s.tone)}>
        {s.ring && <path d={s.ring} stroke="currentColor" strokeWidth="1.5" />}
        {s.fill && <path d={s.fill} fill="currentColor" />}
        {s.cut && <path d={s.cut} strokeWidth="1.5" className="stroke-surface-raised" />}
      </svg>
      {label ?? s.word}
    </span>
  )
}

export default StatusBadge
