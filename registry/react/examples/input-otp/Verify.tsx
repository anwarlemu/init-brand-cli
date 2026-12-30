'use client'
import { useState } from 'react'
import { InputOtp } from '@/react/components/ui/InputOtp'

export default function Verify() {
  const [done, setDone] = useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="type-label text-fg-soft">Code from your email</p>
      <InputOtp label="Code from your email" split={3} onValueChange={() => setDone(false)} onComplete={() => setDone(true)} />
      <p className="type-caption text-fg-muted" role="status">{done ? 'Checking the config.' : 'We sent it to you@acme.com.'}</p>
    </div>
  )
}
