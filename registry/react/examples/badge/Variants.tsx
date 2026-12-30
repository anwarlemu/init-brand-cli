import { Badge } from '@/react/components/ui/Badge'

export default function Variants() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge>All</Badge>
        <Badge variant="info">IT</Badge>
        <Badge variant="default">Engineering</Badge>
        <Badge variant="danger">Closed</Badge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge variant="default" dot>Live</Badge>
        <Badge variant="default" dot>Draft</Badge>
      </div>
    </div>
  )
}
