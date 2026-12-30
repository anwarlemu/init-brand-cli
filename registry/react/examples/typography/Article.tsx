import { Text } from '@/react/components/ui/Text'

export default function Article() {
  return (
    <article className="flex max-w-2xl flex-col">
      <Text variant="label">Customer stories</Text>
      <Text variant="h1" className="mt-4">How Acme closed its ticket queue.</Text>
      <Text variant="lead" className="mt-4">One month, eleven runbooks and the tickets that never came.</Text>
      <Text variant="p" className="mt-6">Acme had a full queue every Monday. The same five requests made up most of it.</Text>
      <Text variant="h2" className="mt-10">What the runs showed</Text>
      <Text variant="p" className="mt-4">Most tickets had one cause. An expired certificate had locked out forty people, one at a time.</Text>
      <Text variant="blockquote" className="mt-6">One cause, forty tickets.</Text>
      <Text variant="h3" className="mt-10">What changed</Text>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 type-body text-fg">
        <li>Runbooks the team wrote in a sentence.</li>
        <li>A dry run before every change.</li>
        <li>A message to the owner when a run ends.</li>
      </ul>
      <Text variant="h4" className="mt-10">Keep it going</Text>
      <Text variant="p" className="mt-4">Every run lands in the log at <Text variant="code" as="code">new-hire-setup</Text>, so the next month starts where this one ended.</Text>
      <Text variant="large" className="mt-6">39 certificates renewed.</Text>
      <Text variant="small" className="mt-2">Approved by Acme IT</Text>
      <Text variant="muted" className="mt-1">Undo any time.</Text>
    </article>
  )
}
