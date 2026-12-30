import { ScrollArea } from '@/react/components/ui/ScrollArea'

const PROJECTS = [
  'New hire setup',
  'Laptop checks',
  'License cleanup',
  'Backup checks',
  'Certificate renewal',
  'Admin audit',
  'Disk space',
  'VPN access',
  'Password resets',
  'Printer setup',
  'Offboarding',
  'Group cleanup',
  'Patch window',
  'Phishing reports',
  'Domain renewal',
  'Meeting rooms',
  'Guest Wi-Fi',
  'Lost devices',
  'Shared drives',
  'Weekly report',
]

const SCREENS = ['Run 1', 'Run 2', 'Run 3', 'Run 4', 'Run 5', 'Run 6']

export default function Lists() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <ScrollArea label="Runbooks" className="h-72 rounded-container border border-edge">
        <div className="p-4">
          <p className="type-label text-fg-soft">Runbooks</p>
          <ul className="mt-3">
            {PROJECTS.map((b) => <li key={b} className="border-t border-edge py-2 type-ui text-fg first:border-t-0">{b}</li>)}
          </ul>
        </div>
      </ScrollArea>
      <ScrollArea label="Runs" axis="x" className="rounded-container border border-edge">
        <ul className="flex w-max gap-4 p-4">
          {SCREENS.map((c) => (
            <li key={c} className="flex w-36 shrink-0 flex-col gap-2">
              <div className="aspect-square w-full rounded-container bg-surface-raised" />
              <p className="type-caption text-fg-muted">{c}</p>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  )
}
