import { Combobox } from '@/react/components/ui/Combobox'
const formats = [
  { value: 'all', label: 'All stages', pinned: true },
  { value: 'draft', label: 'Draft' },
  { value: 'review', label: 'In review' },
  { value: 'dry-run', label: 'Dry run' },
  { value: 'live', label: 'Live' },
]

export default function Format() {
  return (
    <div className="h-72 w-56 max-w-full">
      <Combobox defaultValue="all" options={formats} label="Stage" filter={false} matchWidth />
    </div>
  )
}
