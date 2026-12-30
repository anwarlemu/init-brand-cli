import { Checkbox } from '@/react/components/ui/Checkbox'

export default function States() {
  return (
    <div className="flex flex-col gap-1">
      <Checkbox label="Email me when a run ends" />
      <Checkbox label="Show finished runbooks" defaultChecked />
      <Checkbox label="Include drafts" hint="Runs still in review." defaultChecked />
      <Checkbox label="I agree to the terms" invalid />
      <Checkbox label="Network runbooks" hint="Coming soon." disabled />
    </div>
  )
}
