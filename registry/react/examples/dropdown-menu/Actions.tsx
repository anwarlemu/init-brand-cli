import { BookmarkSimpleIcon, DotsThreeIcon, DownloadSimpleIcon, FlagIcon, LinkIcon } from '@phosphor-icons/react/ssr'
import { DropdownMenu } from '@/react/components/ui/DropdownMenu'
import { MenuItem } from '@/react/components/ui/MenuItem'
import { MenuLabel } from '@/react/components/ui/MenuLabel'
import { MenuSeparator } from '@/react/components/ui/MenuSeparator'

export default function Actions() {
  return (
    <div className="flex h-72 w-full items-start justify-center pt-2">
      <DropdownMenu label="Runbook actions" defaultOpen trigger={<><DotsThreeIcon size={16} aria-hidden="true" />Actions</>}>
        <MenuLabel>New hire setup</MenuLabel>
        <MenuItem><BookmarkSimpleIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Share</MenuItem>
        <MenuItem><LinkIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Copy link</MenuItem>
        <MenuItem><DownloadSimpleIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Download</MenuItem>
        <MenuSeparator />
        <MenuItem danger><FlagIcon size={16} className="shrink-0" aria-hidden="true" />Archive</MenuItem>
      </DropdownMenu>
    </div>
  )
}
