'use client'
import { DataTable } from '@/react/components/ui/DataTable'
const formats = ['Access', 'Devices', 'Servers']
const statuses = ['In progress', 'Finished']
const names = ['Access', 'Devices', 'Licenses', 'Security', 'Servers', 'Email', 'Network', 'Printers']
const rows = Array.from({ length: 17 }, (_, i) => ({
  id: `p-${i + 1}`,
  name: `Acme ${names[i % names.length]!}${i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ''}`,
  format: formats[i % 3]!,
  status: statuses[i % 4 === 3 ? 1 : 0]!,
  days: ((i * 17) % 20) + 2,
  hours: ((i * 37) % 160) + 12,
  runs: ((i * 13) % 48) + 6,
}))
const columns = [
  { key: 'name', label: 'Runbook', sortable: true },
  { key: 'format', label: 'Team' },
  { key: 'status', label: 'Status', muted: true },
  { key: 'days', label: 'Weeks', align: 'right' as const, sortable: true },
  { key: 'hours', label: 'Hours', align: 'right' as const, sortable: true },
  { key: 'runs', label: 'Runs', align: 'right' as const, sortable: true },
]
const filters = [{ key: 'format', label: 'Team', options: formats }, { key: 'status', label: 'Status', options: statuses }]

export default function Runbooks() {
  return (
    <div className="min-h-110 w-full">
      <DataTable columns={columns} rows={rows} rowKey="id" label="Runbooks" filters={filters} cell={{ hours: ({ value }) => `${value} h` }} />
    </div>
  )
}
