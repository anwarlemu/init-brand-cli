import { Breadcrumb } from '@/react/components/ui/Breadcrumb'

export default function Runbook() {
  return (
    <Breadcrumb
      className="max-w-full"
      items={[
        { label: 'Runbooks', href: '#runbooks' },
        { label: 'New hire setup', href: '#new-hire-setup' },
        { label: 'Create the account' },
      ]}
    />
  )
}
