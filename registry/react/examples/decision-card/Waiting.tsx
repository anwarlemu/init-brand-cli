import { DecisionCard } from '@/react/components/product/DecisionCard'

export default function Waiting() {
  return (
    <div className="flex w-120 max-w-full flex-col gap-4">
      <DecisionCard title="Only company laptops can sign in"><p className="type-ui text-fg-soft">14 people on the field team would be locked out.</p></DecisionCard>
      <DecisionCard title="Renew 39 certificates" status="done"><p className="type-ui text-fg-soft">Renewed on 28 Aug.</p></DecisionCard>
    </div>
  )
}
