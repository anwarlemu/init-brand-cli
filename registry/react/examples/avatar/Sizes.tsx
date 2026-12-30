import { Avatar } from '@/react/components/ui/Avatar'
const members = ['New hire setup', 'Laptop checks', 'License cleanup', 'Certificate renewal']

export default function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar name="New hire setup" size="sm" />
        <Avatar name="New hire setup" size="md" />
        <Avatar name="New hire setup" size="lg" />
      </div>
      <div className="flex items-center">
        {members.map((m, i) => <span key={m} className={i ? '-ml-2 inline-flex rounded-full border-2 border-surface' : 'inline-flex rounded-full border-2 border-surface'}><Avatar name={m} /></span>)}
        <span className="ml-3 type-caption text-fg-muted">4 members</span>
      </div>
    </div>
  )
}
