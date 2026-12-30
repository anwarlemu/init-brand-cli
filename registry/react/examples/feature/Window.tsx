import { Feature } from '@/react/components/site/Feature'
import { AppWindow } from '@/react/components/product/AppWindow'
import { ChatMessage } from '@/react/components/product/ChatMessage'
import { Button } from '@/react/components/ui/Button'

export default function Window() {
  return (
    <div className="p-10">
      <Feature number={1} label="Teams and Slack" title="You can close the chat now." text="Give Init a project and get back to yours. It checks in when it needs a decision." points={['Works in your chat', 'Asks before it changes anything']}>
        <AppWindow title="Design"><ChatMessage time="10:13"><p>We’re still paying for 23 seats. Want me to use those first?</p><Button size="sm">Yes, please.</Button></ChatMessage></AppWindow>
      </Feature>
    </div>
  )
}
