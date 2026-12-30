import { SiteHeader } from '@/react/components/site/SiteHeader'

export default function Solid() {
  return (
    <SiteHeader links={[{ label: 'Product', href: '#' }, { label: 'Security', href: '#' }, { label: 'Support', href: '#' }]} actions={[{ label: 'Book a demo', href: '#' }]} />
  )
}
