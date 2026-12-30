import { Slider } from '@/react/components/ui/Slider'

export default function States() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-4">
      <Slider label="Hours a week" defaultValue={0} />
      <Slider label="Run time" defaultValue={50} />
      <Slider label="Review time" defaultValue={100} />
      <Slider label="Locked share" defaultValue={40} disabled />
    </div>
  )
}
