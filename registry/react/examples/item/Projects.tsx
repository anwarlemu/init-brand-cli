import { Item } from '@/react/components/ui/Item'
import { ItemGroup } from '@/react/components/ui/ItemGroup'

const PROJECTS = [
  { name: 'New hire setup', count: '48 runs' },
  { name: 'Laptop checks', count: '112 runs' },
  { name: 'License cleanup', count: '36 runs' },
]

export default function Runbooks() {
  return (
    <div className="w-full max-w-md rounded-container bg-surface-raised p-2">
      <ItemGroup>
        {PROJECTS.map((b) => (
          <li key={b.name}><Item href="#runbooks" arrow size="sm" title={b.name} description={b.count} /></li>
        ))}
      </ItemGroup>
    </div>
  )
}
