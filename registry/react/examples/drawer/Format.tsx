'use client'
import { useState } from 'react'
import { CheckIcon, SlidersHorizontalIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Drawer } from '@/react/components/ui/Drawer'
const teams = ['All teams', 'Access', 'Devices', 'Licenses', 'Servers']

export default function Format() {
  const [open, setOpen] = useState(false)
  const [team, setTeam] = useState('All teams')
  return (
    <div className="flex min-h-72 items-center justify-center">
      <Button variant="secondary" onClick={() => setOpen(true)}><SlidersHorizontalIcon size={16} aria-hidden="true" />{team}</Button>
      <Drawer open={open} onOpenChange={setOpen} title="Team" description="Show one team, or all of them.">
        {(close) => (
          <ul className="flex flex-col gap-1">
            {teams.map((f) => (
              <li key={f}>
                <button type="button" aria-pressed={team === f} data-autofocus={team === f || undefined} className="rounded-control flex h-11 w-full cursor-pointer items-center gap-3 px-3 text-left type-body text-fg outline-none transition-[background-color] duration-160 ease-standard hover:bg-action-ghost-hover focus-visible:bg-action-ghost-hover" onClick={() => { setTeam(f); close() }}>
                  <span className="min-w-0 flex-1">{f}</span>
                  {team === f && <CheckIcon size={16} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </Drawer>
    </div>
  )
}
