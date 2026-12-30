import { MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { InputGroup } from '@/react/components/ui/InputGroup'

export default function Addons() {
  return (
    <div className="flex w-96 max-w-full flex-col gap-4">
      <InputGroup aria-label="Search runbooks" placeholder="Search runbooks" start={<MagnifyingGlassIcon size={16} aria-hidden="true" />} />
      <InputGroup aria-label="Runbook link" defaultValue="new-hire-setup" start="acme.com/p/" />
      <InputGroup aria-label="Hours per week" type="number" defaultValue="20" end="hours" />
      <InputGroup aria-label="Invite by email" type="email" placeholder="name@acme.com" end={<Button variant="secondary" size="sm">Invite</Button>} />
    </div>
  )
}
