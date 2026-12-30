import { ThreadArt } from '@/react/components/visuals/ThreadArt'
import { THREAD_ART_KINDS } from '@/lib/thread-art'

export default function Objects() {
  return (
    <div className="grid w-200 max-w-full grid-cols-3 gap-4 text-fg">
      {THREAD_ART_KINDS.map((art) => <div key={art} className="aspect-square border border-edge p-4"><ThreadArt art={art} className="paper-surface" /></div>)}
    </div>
  )
}
