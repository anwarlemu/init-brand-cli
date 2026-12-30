import { Button } from '@/react/components/ui/Button'
import { Card } from '@/react/components/ui/Card'

export default function Plan() {
  return (
    <Card
      className="w-150 max-w-full"
      title="Access review"
      description="Every quarter, on the first Monday"
      actions={<Button className="w-full">Start with one runbook</Button>}
    >
      <ul className="flex flex-col gap-2 type-ui text-fg">
        <li>Every admin account</li>
        <li>Onboarding</li>
        <li>A log of every step, change and answer</li>
      </ul>
    </Card>
  )
}
