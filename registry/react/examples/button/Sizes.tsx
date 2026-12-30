import { MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Search</Button>
      <Button size="md">Search</Button>
      <Button size="lg">Search</Button>
      <Button icon variant="secondary" aria-label="Search"><MagnifyingGlassIcon size={16} aria-hidden="true" /></Button>
    </div>
  )
}
