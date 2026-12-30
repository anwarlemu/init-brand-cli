import { StatusBadge } from '@/react/components/product/StatusBadge'
import { STATUSES } from '@/lib/status'

export default function All() {
  return (
    <div className="flex flex-col items-start gap-3">{STATUSES.map((s) => <StatusBadge key={s} status={s} />)}</div>
  )
}
