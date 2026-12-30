import { Resizable } from '@/react/components/ui/Resizable'

export default function Panes() {
  return (
    <Resizable
      className="h-64 w-full max-w-xl rounded-container border border-edge"
      label="Resize runbooks and run"
      defaultValue={40}
      withHandle
      first={
        <div className="flex h-full flex-col gap-2 p-4">
          <p className="type-label text-fg-soft">Runbooks</p>
          <p className="type-ui text-fg">New hire setup</p>
          <p className="type-ui text-fg-muted">Laptop checks</p>
          <p className="type-ui text-fg-muted">License cleanup</p>
        </div>
      }
      second={
        <div className="flex h-full flex-col gap-3 p-4">
          <p className="type-label text-fg-soft">Run</p>
          <div className="flex-1 rounded-container bg-surface-raised" />
          <p className="type-caption text-fg-muted">VPN access for a new laptop. Finished today.</p>
        </div>
      }
    />
  )
}
