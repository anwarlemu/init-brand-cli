import { Tabs } from '@/react/components/ui/Tabs'

export default function Line() {
  return (
    <Tabs
      className="w-full max-w-lg"
      variant="line"
      label="Runbook sections"
      options={[{ value: 'runs', label: 'Runs' }, { value: 'changes', label: 'Changes' }, { value: 'notes', label: 'Notes' }, { value: 'export', label: 'Export', disabled: true }]}
      defaultValue="runs"
      panels={{
        runs: <p className="type-ui text-fg-muted">48 runs, newest first.</p>,
        changes: <p className="type-ui text-fg-muted">6 changes in this runbook.</p>,
        notes: <p className="type-ui text-fg-muted">No notes yet.</p>,
      }}
    />
  )
}
