import { Logo } from '@/react/components/visuals/Logo'

export default function Loops() {
  return (
    <div className="flex items-center gap-12">
      <Logo variant="mark" height={56} loop="scan" label="Loading" />
      <Logo variant="mark" height={56} loop="typing" label="Writing" />
    </div>
  )
}
