import { Seal } from '@/react/components/visuals/Seal'

export default function Kinds() {
  return (
    <div className="flex flex-wrap gap-6">
      <Seal kind="swirl" title="SOC 2" note="Type 1" />
      <Seal kind="net" title="GDPR" note="Assessed" />
      <Seal kind="rays" title="HIPAA" note="Assessed" />
    </div>
  )
}
