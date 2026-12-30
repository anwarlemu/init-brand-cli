import { PageHeader } from '@/react/components/product/PageHeader'
import { Button } from '@/react/components/ui/Button'

export default function Header() {
  return (
    <PageHeader title="Tickets" ask="Ask about Tickets"><Button size="sm">New ticket</Button></PageHeader>
  )
}
