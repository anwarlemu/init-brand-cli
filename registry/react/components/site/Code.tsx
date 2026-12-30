import { codeRuns } from '@/lib/code'
import { cn } from '@/react/lib/cn'

export interface CodeProps {
  source: string
  /** shell, ts, python or json (json keeps `#` as text). */
  language?: string
  className?: string
}

export function Code({ source, language = 'shell', className }: CodeProps) {
  return (
    <pre data-ds="code" className={cn('m-0 w-max type-code text-fg [tab-size:2]', className)}>
      <code>{codeRuns(source, language).map((r, i) => (r.dim ? <span key={i} className="text-fg-muted">{r.text}</span> : r.text))}</code>
    </pre>
  )
}

export default Code
