import { Ribbon } from '@/react/components/visuals/Ribbon'

export default function Day() {
  return (
    <div data-ground="day" className="relative h-160 w-full overflow-hidden bg-surface bg-day">
      <Ribbon route="cross" day />
    </div>
  )
}
