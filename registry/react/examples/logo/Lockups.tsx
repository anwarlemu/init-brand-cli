import { Logo } from '@/react/components/visuals/Logo'

export default function Lockups() {
  return (
    <div className="flex items-center gap-12">
      <Logo height={56} />
      <Logo variant="mark" height={56} />
    </div>
  )
}
