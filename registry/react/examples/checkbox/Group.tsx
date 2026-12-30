'use client'
import { useState } from 'react'
import { Checkbox } from '@/react/components/ui/Checkbox'
const formats = ['Access', 'Devices', 'Licenses']

export default function Group() {
  const [picked, setPicked] = useState<string[]>(['Access'])
  const all = picked.length === formats.length
  return (
    <fieldset className="flex flex-col">
      <legend className="mb-2 type-label text-fg-muted">Team</legend>
      <Checkbox label="All teams" checked={all} indeterminate={!all && picked.length > 0} onCheckedChange={(on) => setPicked(on ? formats : [])} />
      <div className="flex flex-col pl-7">
        {formats.map((f) => (
          <Checkbox key={f} label={f} checked={picked.includes(f)} onCheckedChange={(on) => setPicked(on ? [...picked, f] : picked.filter((p) => p !== f))} />
        ))}
      </div>
    </fieldset>
  )
}
