'use client'
import { useState } from 'react'
import { Button } from '@/react/components/ui/Button'
import { Dialog } from '@/react/components/ui/Dialog'

export default function Plan() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-96 items-center justify-center">
      <Button variant="secondary" onClick={() => setOpen(true)}>How a run works</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Access review"
        description="Every quarter, on the first Monday."
        foot={<><Button variant="secondary" onClick={() => setOpen(false)}>Not now</Button><Button onClick={() => setOpen(false)}>Start with one runbook</Button></>}
      >
        <ul className="flex list-disc flex-col gap-2 pl-5 type-ui text-fg-soft">
          <li>Every step, tried on a copy first.</li>
          <li>Accounts, groups and laptops.</li>
          <li>One coworker from first ticket to closed.</li>
        </ul>
      </Dialog>
    </div>
  )
}
