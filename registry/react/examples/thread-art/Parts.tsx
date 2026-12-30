import { ThreadArt } from '@/react/components/visuals/ThreadArt'

export default function Parts() {
  return (
    <div className="size-80 text-fg">
      <ThreadArt className="paper-surface" art={[{ slab: { w: 150, h: 190, d: 40, cut: 24, face: 5, gap: 9, slices: 3, mark: 'line' } }]} />
    </div>
  )
}
