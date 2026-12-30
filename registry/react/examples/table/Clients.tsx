import { Button } from '@/react/components/ui/Button'
import { Table } from '@/react/components/ui/Table'

const CLIENTS = [
  { name: 'Acme', runbooks: 6, added: 'Jan 12' },
  { name: 'Acme Labs', runbooks: 3, added: 'Feb 3' },
  { name: 'Acme Goods', runbooks: 2, added: 'Mar 21' },
]

export default function People() {
  return (
    <Table framed label="Teams">
      <thead>
        <tr>
          <th>Team</th>
          <th className="text-right">Runbooks</th>
          <th>Added</th>
          <th><span className="sr-only">Actions</span></th>
        </tr>
      </thead>
      <tbody>
        {CLIENTS.map((b) => (
          <tr key={b.name}>
            <td>{b.name}</td>
            <td className="text-right">{b.runbooks}</td>
            <td className="text-fg-muted">{b.added}</td>
            <td className="text-right"><Button variant="secondary" size="sm">Open</Button></td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
