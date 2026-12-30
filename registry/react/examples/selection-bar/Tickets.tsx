import { SelectionBar } from '@/react/components/product/SelectionBar'
import { Button } from '@/react/components/ui/Button'

export default function Tickets() {
  return (
    <div className="relative h-40">
      <SelectionBar count={2} label="Actions for the selected tickets">
        <Button size="sm" variant="secondary">Change status</Button>
        <Button size="sm" variant="secondary">Assign</Button>
        <Button size="sm" variant="secondary">Change priority</Button>
      </SelectionBar>
    </div>
  )
}
