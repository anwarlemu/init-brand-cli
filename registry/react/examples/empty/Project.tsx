import { BookmarkSimpleIcon, MagnifyingGlassIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Empty } from '@/react/components/ui/Empty'

export default function Runbook() {
  return (
    <Empty className="max-w-160" icon={<BookmarkSimpleIcon size={20} />} title="No runs yet." description="A run shows here as soon as a runbook starts.">
      <Button><MagnifyingGlassIcon size={16} aria-hidden="true" />Start a run</Button>
      <Button variant="secondary">Import a list</Button>
    </Empty>
  )
}
