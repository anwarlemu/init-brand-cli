import { BookmarkSimpleIcon, GridFourIcon, PlayIcon } from '@phosphor-icons/react/ssr'
import { Toggle } from '@/react/components/ui/Toggle'

export default function Toolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle defaultPressed><PlayIcon size={16} aria-hidden="true" />Access</Toggle>
      <Toggle><GridFourIcon size={16} aria-hidden="true" />Devices</Toggle>
      <Toggle variant="outline" icon aria-label="Saved only"><BookmarkSimpleIcon size={16} aria-hidden="true" /></Toggle>
      <Toggle variant="outline" disabled>Network</Toggle>
    </div>
  )
}
