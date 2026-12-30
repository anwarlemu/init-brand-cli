'use client'
import { Collapsible } from '@/react/components/ui/Collapsible'
const runbooks = ['Laptop checks', 'Backup checks', 'License cleanup']

export default function Runbooks() {
  return (
    <div className="w-100 max-w-full">
      <p className="py-2 type-ui text-fg">New hire setup</p>
      <Collapsible defaultOpen trigger={(open) => <span className="text-fg-muted">{open ? 'Show fewer runbooks' : 'Show 3 more runbooks'}</span>}>
        <ul className="flex flex-col">
          {runbooks.map((b) => <li key={b} className="py-2 type-ui text-fg">{b}</li>)}
        </ul>
      </Collapsible>
    </div>
  )
}
