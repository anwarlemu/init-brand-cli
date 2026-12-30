'use client'
import { useState } from 'react'
import { Combobox } from '@/react/components/ui/Combobox'
const categories = [
  { value: 'access', label: 'Access', hint: '12' },
  { value: 'devices', label: 'Devices', hint: '8' },
  { value: 'licenses', label: 'Licenses', hint: '6' },
  { value: 'onboarding', label: 'Onboarding', hint: '5' },
  { value: 'offboarding', label: 'Offboarding', hint: '4' },
  { value: 'reviews', label: 'Access reviews', hint: '3' },
  { value: 'printers', label: 'Printers', hint: '2' },
]

export default function Category() {
  const [picked, setPicked] = useState('')
  return (
    <div className="flex h-96 w-72 max-w-full flex-col gap-2">
      <label htmlFor="combobox-team" className="type-label text-fg-soft">Team</label>
      <Combobox id="combobox-team" value={picked} onValueChange={(v) => setPicked(String(v))} options={categories} label="Team" placeholder="Choose a team" filterLabel="Filter teams" matchWidth />
      <p className="type-caption text-fg-muted" aria-live="polite">{picked ? `Showing ${categories.find((c) => c.value === picked)?.label} runbooks.` : 'Filter by one team at a time.'}</p>
    </div>
  )
}
