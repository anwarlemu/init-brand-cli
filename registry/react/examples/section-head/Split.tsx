import { SectionHead } from '@/react/components/site/SectionHead'
import { HOME } from '@/lib/pages/home'

export default function Split() {
  return (
    <div className="p-10"><SectionHead layout="split" label={HOME.cause.label} title={HOME.cause.title} text={HOME.cause.text} /></div>
  )
}
