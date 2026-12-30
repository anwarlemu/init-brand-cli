import { SettingsGroup } from '@/react/components/product/SettingsGroup'
import { SettingsRow } from '@/react/components/product/SettingsRow'
import { Button } from '@/react/components/ui/Button'
import { Switch } from '@/react/components/ui/Switch'

export default function Team() {
  return (
    <div className="w-160 max-w-full">
      <SettingsGroup title="Team" action={<Button size="sm" variant="secondary">Add people</Button>}>
        <SettingsRow label="Name">IT Operations <Button size="sm" variant="secondary">Rename</Button></SettingsRow>
        <SettingsRow label="Dry runs" text="Try every change on a copy first"><Switch label="Dry runs" defaultChecked /></SettingsRow>
      </SettingsGroup>
    </div>
  )
}
