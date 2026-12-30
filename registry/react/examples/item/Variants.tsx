import { BookmarkSimpleIcon, SparkleIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Item } from '@/react/components/ui/Item'

export default function Variants() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Item variant="outline" title="New hire setup" description="48 runs in 6 days, updated today." media={<BookmarkSimpleIcon size={20} aria-hidden="true" />} actions={<Button variant="secondary" size="sm">Open</Button>} />
      <Item variant="muted" size="sm" title="New runs" description="12 since your last visit." media={<SparkleIcon size={16} aria-hidden="true" />} actions={<Button variant="ghost" size="sm">Review</Button>} />
      <Item title="Weekly digest" description="Every Monday, what ran and what is next." actions={<Button variant="secondary" size="sm">Turn on</Button>} />
    </div>
  )
}
