'use client'
import { useState } from 'react'
import { DatePicker } from '@/react/components/ui/DatePicker'

export default function Field() {
  const [day, setDay] = useState<Date | null>(null)
  return (
    <div className="flex h-110 w-full max-w-80 flex-col gap-2">
      <label htmlFor="runbook-start" className="type-label text-fg-muted">Runbook starts</label>
      <DatePicker id="runbook-start" value={day} onValueChange={setDay} aria-describedby="runbook-start-hint" />
      <p id="runbook-start-hint" className="type-caption text-fg-muted">{day ? `Kickoff on ${day.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}.` : 'The day of the first run.'}</p>
    </div>
  )
}
