import { Tabs } from '@/react/components/ui/Tabs'

export default function Segmented() {
  return (
    <Tabs
      className="w-96 max-w-full"
      label="Who can open it"
      options={[{ value: 'owners', label: 'Admins' }, { value: 'people', label: 'People' }, { value: 'employees', label: 'Employees' }]}
      defaultValue="owners"
      panels={{
        owners: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">Admins</p><p className="mt-1 type-ui text-fg-muted">Runbooks, tickets and access in one place.</p></div>,
        people: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">People</p><p className="mt-1 type-ui text-fg-muted">New runbooks, sent by email.</p></div>,
        employees: <div className="rounded-container bg-surface-raised p-6"><p className="type-ui-strong text-fg">Employees</p><p className="mt-1 type-ui text-fg-muted">Everyone who asks IT for something.</p></div>,
      }}
    />
  )
}
