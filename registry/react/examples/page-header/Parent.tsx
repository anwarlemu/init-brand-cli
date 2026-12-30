import { PageHeader } from '@/react/components/product/PageHeader'

export default function Parent() {
  return (
    <PageHeader title="New hire setup" parent={{ label: 'Runbooks', href: '#' }} />
  )
}
