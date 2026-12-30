import { Textarea } from '@/react/components/ui/Textarea'

export default function Invalid() {
  return (
    <div className="flex w-96 max-w-full flex-col gap-2">
      <label htmlFor="textarea-note" className="type-label text-fg-soft">Note</label>
      <Textarea id="textarea-note" name="note" rows={3} invalid aria-describedby="textarea-note-error" defaultValue="Every account from the last year that has admin rights and no owner, sorted by app." />
      <p id="textarea-note-error" className="type-caption text-fg-danger">Keep the note under 80 characters.</p>
    </div>
  )
}
