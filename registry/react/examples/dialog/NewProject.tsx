'use client'
import { useState } from 'react'
import { Button } from '@/react/components/ui/Button'
import { Dialog } from '@/react/components/ui/Dialog'
import { Input } from '@/react/components/ui/Input'

export default function NewProject() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('A runbook holds the steps for one job.')
  return (
    <div className="flex min-h-96 flex-col items-center justify-center gap-3">
      <Button onClick={() => setOpen(true)}>New runbook</Button>
      <p className="type-caption text-fg-muted" aria-live="polite">{note}</p>
      <Dialog open={open} onOpenChange={setOpen} title="New runbook" description="Name it after the job.">
        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault()
            const name = new FormData(e.currentTarget).get('name') || 'Untitled runbook'
            setNote(`Created ${name}.`)
            setOpen(false)
          }}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="new-project-name" className="type-label text-fg-soft">Name</label>
            <Input id="new-project-name" name="name" placeholder="New hire setup" />
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create runbook</Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}
