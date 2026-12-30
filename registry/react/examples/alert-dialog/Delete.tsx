'use client'
import { useState } from 'react'
import { Button } from '@/react/components/ui/Button'
import { AlertDialog } from '@/react/components/ui/AlertDialog'

export default function Delete() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('New hire setup: 48 runs.')
  return (
    <div className="flex min-h-72 flex-col items-center justify-center gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}>Archive runbook</Button>
      <p className="type-caption text-fg-muted" aria-live="polite">{note}</p>
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        title="Archive this runbook?"
        description="New hire setup and its 48 runs leave everyone's list. This can't be undone."
        action="Archive runbook"
        onConfirm={() => setNote('Runbook archived.')}
        onCancel={() => setNote('Kept the runbook.')}
      />
    </div>
  )
}
