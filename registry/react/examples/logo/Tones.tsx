import { Logo } from '@/react/components/visuals/Logo'

export default function Tones() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="flex h-32 w-64 items-center justify-center gap-8 border border-edge bg-surface-raised"><Logo height={32} tone="auto" /><Logo variant="mark" height={32} tone="auto" /></div>
      <div className="flex h-32 w-64 items-center justify-center gap-8 border border-edge bg-(--ds-color-white)"><Logo height={32} tone="color" /><Logo variant="mark" height={32} tone="color" /></div>
      <div className="flex h-32 w-64 items-center justify-center gap-8 border border-edge bg-(--ds-color-tint)"><Logo height={32} tone="ink" /><Logo variant="mark" height={32} tone="ink" /></div>
      <div className="flex h-32 w-64 items-center justify-center gap-8 border border-edge bg-(--ds-color-blue)"><Logo height={32} tone="white" /><Logo variant="mark" height={32} tone="white" /></div>
    </div>
  )
}
