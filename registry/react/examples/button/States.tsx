import { ArrowUpRightIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'

export default function States() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Start with one runbook</Button>
      <Button variant="secondary" disabled>How it works</Button>
      <Button href="#work" variant="secondary">See a dry run <ArrowUpRightIcon size={16} aria-hidden="true" /></Button>
    </div>
  )
}
