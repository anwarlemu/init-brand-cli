import { Textarea } from '@/react/components/ui/Textarea'

export default function Brief() {
  return (
    <div className="flex w-96 max-w-full flex-col gap-2">
      <label htmlFor="textarea-steps" className="type-label text-fg-soft">Runbook steps</label>
      <Textarea id="textarea-steps" name="steps" placeholder="What the runbook does, who it is for and when it runs." />
      <p className="type-caption text-fg-muted">The team sees this at the top of the runbook.</p>
    </div>
  )
}
