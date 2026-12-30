import { BookmarkSimpleIcon, DownloadSimpleIcon, EyeSlashIcon, LinkIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { Tooltip } from '@/react/components/ui/Tooltip'
const tools = [
  { label: 'Share', icon: BookmarkSimpleIcon },
  { label: 'Copy link', icon: LinkIcon },
  { label: 'Download', icon: DownloadSimpleIcon },
  { label: 'Hide', icon: EyeSlashIcon },
]

export default function Tools() {
  return (
    <div className="flex min-h-24 items-start justify-center gap-1">
      {tools.map((t) => (
        <Tooltip key={t.label} text={t.label}>
          <Button variant="ghost" icon aria-label={t.label}><t.icon size={16} /></Button>
        </Tooltip>
      ))}
    </div>
  )
}
