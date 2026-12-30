import { StampRow } from '@/react/components/visuals/StampRow'
import { HOME } from '@/lib/pages/home'

export default function Row() {
  return (
    <div className="w-full px-10 py-12"><StampRow stamps={HOME.uses.stamps} /></div>
  )
}
