'use client'
import { useRef } from 'react'
import { Button } from '@/react/components/ui/Button'
import { toast, Toaster } from '@/react/components/ui/Sonner'

export default function Runbook() {
  const count = useRef(23)
  function save() {
    count.current += 1
    toast('Shared', { description: `New hire setup is open to ${count.current} people.`, action: { label: 'Undo' } })
  }
  return (
    <div className="flex min-h-72 flex-wrap items-start justify-center gap-2">
      <Button onClick={save}>Share</Button>
      <Button variant="secondary" onClick={() => toast('Message sent', { description: 'We reply within a day.' })}>Send message</Button>
      <Toaster />
    </div>
  )
}
