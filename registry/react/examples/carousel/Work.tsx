'use client'
import { Carousel } from '@/react/components/ui/Carousel'
const work = [
  { title: 'New hire setup', meta: 'Access, 6 steps' },
  { title: 'Certificate renewal', meta: 'Devices, 4 steps' },
  { title: 'Laptop checks', meta: 'Access, 10 steps' },
  { title: 'License cleanup', meta: 'Servers, 5 steps' },
  { title: 'Backup checks', meta: 'Servers, 12 steps' },
]

export default function Work() {
  return (
    <div className="w-full max-w-238">
      <Carousel
        label="Recent work"
        count={work.length}
        perView={3}
        slide={({ index }) => (
          <div className="flex flex-col gap-3">
            <div className="flex aspect-[4/5] items-end rounded-container bg-surface-raised p-4">
              <span className="type-label text-fg-muted">{`Runbook ${index + 1}`}</span>
            </div>
            <div className="flex flex-col gap-1">
              <p className="type-ui-strong">{work[index]!.title}</p>
              <p className="type-caption text-fg-muted">{work[index]!.meta}</p>
            </div>
          </div>
        )}
      />
    </div>
  )
}
