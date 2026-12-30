import { Table } from '@/react/components/ui/Table'

const PROJECTS = [
  { name: 'New hire setup', runs: 48, changes: 12, updated: 'Today' },
  { name: 'Laptop checks', runs: 112, changes: 9, updated: 'Yesterday' },
  { name: 'License cleanup', runs: 36, changes: 21, updated: '3 days ago' },
  { name: 'Certificate renewal', runs: 27, changes: 8, updated: 'Last week' },
]

export default function Runbooks() {
  return (
    <Table>
      <caption>Runbooks for Acme.</caption>
      <thead>
        <tr>
          <th>Runbook</th>
          <th className="text-right">Runs</th>
          <th className="text-right">Changes</th>
          <th>Updated</th>
        </tr>
      </thead>
      <tbody>
        {PROJECTS.map((b) => (
          <tr key={b.name} data-state={b.name === 'New hire setup' ? 'selected' : undefined}>
            <td>{b.name}</td>
            <td className="text-right">{b.runs}</td>
            <td className="text-right">{b.changes}</td>
            <td className="text-fg-muted">{b.updated}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td>Total</td>
          <td className="text-right">223</td>
          <td className="text-right">50</td>
          <td />
        </tr>
      </tfoot>
    </Table>
  )
}
