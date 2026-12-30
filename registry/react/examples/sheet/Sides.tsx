'use client'
import { useState } from 'react'
import { Button } from '@/react/components/ui/Button'
import { Sheet, type SheetSide } from '@/react/components/ui/Sheet'
const sides: SheetSide[] = ['top', 'right', 'bottom', 'left']

export default function Sides() {
  const [side, setSide] = useState<SheetSide | null>(null)
  return (
    <div className="flex min-h-40 flex-wrap items-center justify-center gap-2">
      {sides.map((s) => <Button key={s} variant="secondary" onClick={() => setSide(s)}>{s[0].toUpperCase() + s.slice(1)}</Button>)}
      {sides.map((s) => (
        <Sheet key={s} side={s} open={side === s} onOpenChange={(o) => { if (!o) setSide(null) }} title="Acme" description="Joined in January: 3 runbooks, 1 in review.">
          <p className="type-ui text-fg-soft">Open the person to see every runbook they own.</p>
        </Sheet>
      ))}
    </div>
  )
}
