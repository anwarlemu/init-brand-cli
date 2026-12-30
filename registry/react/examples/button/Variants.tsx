import { Button } from '@/react/components/ui/Button'

export default function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Start with one runbook</Button>
      <Button variant="secondary">How it works</Button>
      <Button variant="ghost">Text us</Button>
    </div>
  )
}
