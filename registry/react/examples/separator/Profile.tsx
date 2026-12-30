import { Separator } from '@/react/components/ui/Separator'

export default function Profile() {
  return (
    <div className="flex w-80 max-w-full flex-col">
      <div className="flex flex-col gap-1">
        <p className="type-ui-strong text-fg">New hire setup</p>
        <p className="type-caption text-fg-muted">48 runs in 6 days.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 type-ui text-fg-soft">
        <span>Runs</span>
        <Separator orientation="vertical" />
        <span>Changes</span>
        <Separator orientation="vertical" />
        <span>Components</span>
      </div>
    </div>
  )
}
