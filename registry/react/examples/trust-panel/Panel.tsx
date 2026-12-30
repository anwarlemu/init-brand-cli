import { TrustPanel } from '@/react/components/site/TrustPanel'
import { HOME } from '@/lib/pages/home'

export default function Panel() {
  return (
    <div className="p-10"><TrustPanel title={HOME.trust.title} text={HOME.trust.text} action={HOME.trust.action} seals={HOME.trust.seals} /></div>
  )
}
