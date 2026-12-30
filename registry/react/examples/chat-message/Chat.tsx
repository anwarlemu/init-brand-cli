import { ChatMessage } from '@/react/components/product/ChatMessage'
import { Button } from '@/react/components/ui/Button'

export default function Chat() {
  return (
    <div className="flex w-120 max-w-full flex-col gap-6">
      <ChatMessage from="person" name="Sam Lee" time="10:12">Can you buy 20 more design seats for the new team?</ChatMessage>
      <ChatMessage time="10:13"><p>We’re still paying for 23 seats assigned to people who’ve left. Want me to use those first?</p><Button size="sm">Yes, please.</Button></ChatMessage>
      <ChatMessage writing />
    </div>
  )
}
