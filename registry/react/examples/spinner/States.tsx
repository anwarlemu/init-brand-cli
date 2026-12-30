import { Button } from '@/react/components/ui/Button'
import { Spinner } from '@/react/components/ui/Spinner'

export default function States() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex items-center gap-3 type-ui text-fg-soft">
        <Spinner label="Running" />
        <span>Trying the change on a copy.</span>
      </div>
      <Button variant="secondary" disabled><Spinner label="Saving" />Saving</Button>
      <Spinner size="md" label="Loading runbooks" />
    </div>
  )
}
