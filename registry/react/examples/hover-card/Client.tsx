'use client'
import { HoverCard } from '@/react/components/ui/HoverCard'

export default function Person() {
  return (
    <div className="flex min-h-64 flex-col items-center gap-3">
      <p className="type-label text-fg-muted">Recent work</p>
      <p className="max-w-90 type-ui text-fg-soft">
        Most of this month's runbooks were written by
        {' '}
        <HoverCard
          card={(
            <>
              <p className="type-ui-strong text-fg">Sam Lee</p>
              <p className="mt-1 type-caption text-fg-muted">IT manager at Acme.</p>
              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 border-t border-edge pt-4 type-caption">
                <dt className="text-fg-muted">Runs finished</dt><dd className="text-right text-fg tabular-nums">128</dd>
                <dt className="text-fg-muted">In review</dt><dd className="text-right text-fg tabular-nums">14</dd>
              </dl>
            </>
          )}
        >
          <a href="#" className="text-fg underline decoration-edge-strong underline-offset-4 transition-[text-decoration-color] duration-160 ease-standard hover:decoration-fg" onClick={(e) => e.preventDefault()}>Sam Lee</a>
        </HoverCard>
        , who joined in January.
      </p>
    </div>
  )
}
