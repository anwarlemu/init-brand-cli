import { Ribbon } from '@/react/components/visuals/Ribbon'

export default function Points() {
  return (
    <div className="relative h-120 w-full overflow-hidden bg-surface">
      <Ribbon route={[{ x: -0.1, y: 0.8, w: 0.8 }, { x: 0.4, y: 0.5, w: 1 }, { x: 1.1, y: 0.2, w: 0.7 }]} />
    </div>
  )
}
