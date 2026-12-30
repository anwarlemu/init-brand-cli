import { Text } from '@/react/components/ui/Text'

export default function Scale() {
  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Display</Text><Text variant="caption">DM Sans 400, 64px at 1.13</Text></div>
        <Text variant="display">Work, done.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Hero</Text><Text variant="caption">DM Sans 400, 92px at 1.13</Text></div>
        <Text variant="hero">The AI coworker for IT.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 1</Text><Text variant="caption">DM Sans 400, 56px at 1.21</Text></div>
        <Text variant="h1">How Init works</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 2</Text><Text variant="caption">DM Sans 400, 36px at 1.22</Text></div>
        <Text variant="h2">Now the queue is empty by Monday noon.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 3</Text><Text variant="caption">DM Sans 500, 24px at 1.33</Text></div>
        <Text variant="h3">What each run leaves behind</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Heading 4</Text><Text variant="caption">DM Sans 500, 20px at 1.4</Text></div>
        <Text variant="h4">A team hands over a runbook</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Lead</Text><Text variant="caption">DM Sans 24px at 1.5, soft</Text></div>
        <Text variant="lead">Init is an AI coworker that takes on IT work.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Paragraph</Text><Text variant="caption">DM Sans 16px at 1.5</Text></div>
        <Text variant="p">It reads your systems, tries each change on a copy, and asks before anything goes live.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Interface</Text><Text variant="caption">DM Sans 16px at 1.5</Text></div>
        <Text variant="ui">Shared with the Acme IT team.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Small</Text><Text variant="caption">DM Sans 500, 16px at 1.5</Text></div>
        <Text variant="small">12 new runs</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Muted</Text><Text variant="caption">DM Sans 16px, soft</Text></div>
        <Text variant="muted">Updated 4 minutes ago.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Caption</Text><Text variant="caption">DM Sans 13px at 1.54, soft</Text></div>
        <Text variant="caption">Every run keeps its log.</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Label</Text><Text variant="caption">DM Sans 500, 16px, sentence case</Text></div>
        <Text variant="label">For IT teams</Text>
      </div>
      <div className="flex flex-col gap-2 border-b border-edge py-6 md:flex-row md:items-baseline md:gap-8">
        <div className="flex shrink-0 flex-col gap-1 md:w-56"><Text variant="label">Code</Text><Text variant="caption">DM Mono 13px at 1.54</Text></div>
        <Text variant="code">new-hire-setup</Text>
      </div>
    </div>
  )
}
