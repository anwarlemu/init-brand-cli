import { MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import { InputGroup } from '@/react/components/ui/InputGroup'

export default function Sizes() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <InputGroup size="sm" aria-label="Search, small" placeholder="Search" start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} />
      <InputGroup size="md" aria-label="Search, medium" placeholder="Search" start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} />
      <InputGroup size="lg" aria-label="Search, large" placeholder="Search" start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} />
      <InputGroup aria-label="Runbook link, taken" defaultValue="acme" start="acme.com/p/" invalid />
    </div>
  )
}
