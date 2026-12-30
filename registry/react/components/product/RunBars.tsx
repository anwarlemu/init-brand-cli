import { cn } from '@/react/lib/cn'

export interface RunBarsProps {
  /** One number a day, oldest first. */
  values: number[]
  /** What the bars count, for assistive tech. */
  label: string
  className?: string
}

export function RunBars({ values, label, className }: RunBarsProps) {
  const most = Math.max(1, ...values)
  return (
    <svg data-ds="run-bars" role="img" aria-label={label} viewBox={`0 0 ${values.length * 4} 16`} width={values.length * 4} height={16} preserveAspectRatio="none" className={cn('block shrink-0', className)}>
      {values.map((v, i) => <rect key={i} x={i * 4 + 1} y={v ? 16 - Math.max(3, Math.round((v / most) * 16)) : 15} width={2} height={v ? Math.max(3, Math.round((v / most) * 16)) : 1} className={v ? 'fill-action-primary' : 'fill-edge-strong'} />)}
    </svg>
  )
}

export default RunBars
