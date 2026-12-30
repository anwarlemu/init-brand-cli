'use client'
import { Carousel } from '@/react/components/ui/Carousel'
const quotes = [
  'The first runbook took an afternoon, and the next one took ten minutes.',
  'Access reviews take an hour now. They used to take a week.',
  'The request was handled before I finished my coffee.',
]

export default function Quotes() {
  return (
    <div className="w-full max-w-150">
      <Carousel
        label="Quotes"
        count={quotes.length}
        slide={({ index }) => (
          <figure className="flex h-full flex-col justify-between gap-8 rounded-container bg-surface-raised p-8 max-sm:p-6">
            <blockquote className="type-heading-3">{quotes[index]}</blockquote>
            <figcaption className="type-caption text-fg-muted">Acme IT team</figcaption>
          </figure>
        )}
      />
    </div>
  )
}
