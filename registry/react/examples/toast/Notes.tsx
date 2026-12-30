'use client'
import { Toast } from '@/react/components/ui/Toast'

export default function Notes() {
  return (
    <div className="flex w-90 max-w-full flex-col gap-3">
      <Toast title="Shared" description="New hire setup is open to 24 people." action={{ label: 'Undo' }} onDismiss={() => {}} />
      <Toast title="Message sent" description="We reply within a day." onDismiss={() => {}} />
    </div>
  )
}
