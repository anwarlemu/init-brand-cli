import { Input } from '@/react/components/ui/Input'

export default function Sizes() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-3">
      <Input size="sm" aria-label="Runbook name, small" placeholder="New hire setup" />
      <Input size="md" aria-label="Runbook name" placeholder="New hire setup" />
      <Input size="lg" aria-label="Runbook name, large" placeholder="New hire setup" />
    </div>
  )
}
