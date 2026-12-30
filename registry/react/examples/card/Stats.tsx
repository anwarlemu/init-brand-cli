import { Card } from '@/react/components/ui/Card'

export default function Stats() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card title="48" description="Runs finished this month" />
      <Card title="112" description="Certificates renewed this year" />
      <Card title="6" description="Changes waiting for approval" />
    </div>
  )
}
