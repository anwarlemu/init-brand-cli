import { Select } from '@/react/components/ui/Select'
const teams = [
  { value: 'access', label: 'Access' },
  { value: 'devices', label: 'Devices' },
  { value: 'servers', label: 'Servers' },
  { value: 'network', label: 'Network', disabled: true },
]
const orders = [
  { value: 'newest', label: 'Newest first' },
  { value: 'longest', label: 'Longest running' },
  { value: 'steps', label: 'Most steps' },
]

export default function Filters() {
  return (
    <div className="flex min-h-72 w-72 max-w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="select-team" className="type-label text-fg-soft">Team</label>
        <Select id="select-team" label="Team" name="team" options={teams} placeholder="Any team" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="select-order" className="type-label text-fg-soft">Sort by</label>
        <Select id="select-order" label="Sort by" name="order" options={orders} defaultValue="longest" />
        <p className="type-caption text-fg-muted">The longest runbooks first.</p>
      </div>
    </div>
  )
}
