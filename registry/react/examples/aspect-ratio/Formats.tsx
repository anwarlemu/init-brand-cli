import { AspectRatio } from '@/react/components/ui/AspectRatio'
import { ThreadArt } from '@/react/components/visuals/ThreadArt'

const formats = [
  { label: 'Square, 1:1', ratio: 1, art: 'lock' },
  { label: 'Portrait, 4:5', ratio: 4 / 5, art: 'key' },
  { label: 'Slide, 16:9', ratio: 16 / 9, art: 'laptop' },
] as const

export default function Formats() {
  return (
    <div className="grid w-200 max-w-full grid-cols-3 items-end gap-4 max-sm:grid-cols-1">
      {formats.map((f) => (
        <AspectRatio key={f.label} ratio={f.ratio} className="rounded-container border border-edge bg-surface-subtle text-fg">
          <div className="absolute inset-x-4 top-4 bottom-12"><ThreadArt art={f.art} className="paper-surface-subtle" /></div>
          <span className="absolute bottom-3 left-3 type-label">{f.label}</span>
        </AspectRatio>
      ))}
    </div>
  )
}
