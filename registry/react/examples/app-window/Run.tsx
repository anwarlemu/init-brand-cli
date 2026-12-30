import { AppWindow } from '@/react/components/product/AppWindow'
import { StatusBadge } from '@/react/components/product/StatusBadge'
import { Checkbox } from '@/react/components/ui/Checkbox'

export default function Run() {
  return (
    <div className="w-160 max-w-full">
      <AppWindow title="New hire setup" end={<StatusBadge status="progress" label="Running" />}>
        <Checkbox defaultChecked>Look up the new hire in the people directory</Checkbox>
        <Checkbox>Assign the baseline groups</Checkbox>
      </AppWindow>
    </div>
  )
}
