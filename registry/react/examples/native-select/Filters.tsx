import { NativeSelect } from '@/react/components/ui/NativeSelect'

export default function Filters() {
  return (
    <div className="grid w-full max-w-120 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <label htmlFor="native-select-team" className="type-label text-fg-soft">Team</label>
        <NativeSelect id="native-select-team" name="team" defaultValue="owners">
          <option value="all">All teams</option>
          <option value="owners">Access</option>
          <option value="devices">Devices</option>
          <option value="build">Servers</option>
        </NativeSelect>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="native-select-range" className="type-label text-fg-soft">Longer than</label>
        <NativeSelect id="native-select-range" name="range" defaultValue="30">
          <option value="7">Two weeks</option>
          <option value="30">A month</option>
          <option value="90">A quarter</option>
        </NativeSelect>
      </div>
    </div>
  )
}
