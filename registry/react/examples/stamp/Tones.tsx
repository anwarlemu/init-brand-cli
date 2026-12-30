import { Stamp } from '@/react/components/visuals/Stamp'

export default function Tones() {
  return (
    <div className="grid w-220 max-w-full grid-cols-4 gap-6 max-md:grid-cols-2">
      <Stamp title="IT security" text="Renews certificates before they expire." art="lock" tone="blue" />
      <Stamp title="Access" text="Lets people back in, day or night." art="key" tone="cream" />
      <Stamp title="Devices" text="Sets up laptops before day one." art="laptop" tone="ink" />
      <Stamp title="Licenses" text="Frees the seats nobody uses." art="licenses" tone="beige" />
    </div>
  )
}
