import { ToggleGroup } from '@/react/components/ui/ToggleGroup'

export default function Teams() {
  return (
    <div className="flex flex-col items-start gap-6">
      <div className="flex flex-col items-start gap-2">
        <p className="type-label text-fg-soft">Teams</p>
        <ToggleGroup label="Teams" multiple defaultValue={['Access', 'Devices']} options={['Access', 'Devices', 'Licenses', { value: 'Network', label: 'Network', disabled: true }]} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <p className="type-label text-fg-soft">Grid</p>
        <ToggleGroup label="Grid" size="sm" defaultValue="Medium" options={['Small', 'Medium', 'Large']} />
      </div>
    </div>
  )
}
