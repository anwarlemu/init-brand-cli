'use client'
import { useState } from 'react'
import { SlidersHorizontalIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Input } from '@/react/components/ui/Input'
import { Sheet } from '@/react/components/ui/Sheet'

export default function Filters() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-40 items-center justify-center">
      <Button variant="secondary" onClick={() => setOpen(true)}><SlidersHorizontalIcon size={16} aria-hidden="true" />Filters</Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Filter runbooks"
        description="Narrow the list to one team and how long the runs took."
        foot={(
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>Reset</Button>
            <Button onClick={() => setOpen(false)}>Show results</Button>
          </>
        )}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="sheet-client" className="type-label text-fg-soft">Person</label>
            <Input id="sheet-client" name="person" defaultValue="Acme" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="sheet-days" className="type-label text-fg-soft">Longer than</label>
            <Input id="sheet-days" name="days" defaultValue="4 weeks" />
            <p className="type-caption text-fg-muted">Counts from the first run.</p>
          </div>
        </div>
      </Sheet>
    </div>
  )
}
