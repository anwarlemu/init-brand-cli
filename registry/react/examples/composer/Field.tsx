import { Composer } from '@/react/components/product/Composer'
import { Button } from '@/react/components/ui/Button'
import { PlusIcon } from '@phosphor-icons/react/ssr'

export default function Field() {
  return (
    <div className="w-120 max-w-full"><Composer><Button size="sm" variant="ghost" icon aria-label="Add a file"><PlusIcon size={14} aria-hidden="true" /></Button></Composer></div>
  )
}
