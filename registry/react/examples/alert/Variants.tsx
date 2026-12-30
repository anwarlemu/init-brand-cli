import { InfoIcon, WarningCircleIcon } from '@phosphor-icons/react/ssr'
import { Alert } from '@/react/components/ui/Alert'
import { Button } from '@/react/components/ui/Button'

export default function Variants() {
  return (
    <div className="flex w-160 max-w-full flex-col gap-3">
      <Alert role="status" title="Your next review is on Thursday." icon={<InfoIcon size={16} />} action={<Button size="sm">Add to calendar</Button>}>
        Bring the questions the team should answer first.
      </Alert>
      <Alert variant="destructive" title="The VPN certificate did not renew." icon={<WarningCircleIcon size={16} />} action={<Button size="sm" variant="secondary">Renew now</Button>}>
        It ends on Friday. After that, nobody can sign in from home.
      </Alert>
      <Alert role="status" title="Dry runs use a copy of your systems." icon={<InfoIcon size={16} />} />
    </div>
  )
}
