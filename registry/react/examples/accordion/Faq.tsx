import { Accordion } from '@/react/components/ui/Accordion'
import { AccordionItem } from '@/react/components/ui/AccordionItem'

export default function Faq() {
  return (
    <Accordion defaultValue="what" className="w-160 max-w-full">
      <AccordionItem value="what" title="What is Init?">An AI coworker for IT. It reads your systems, takes on requests and projects, and finds problems before they reach your team.</AccordionItem>
      <AccordionItem value="price" title="How does a runbook work?">You describe the job, Init drafts the steps, and you publish it.</AccordionItem>
      <AccordionItem value="team" title="Who will I work with?">The coworker that does the work, in the same chat as your team.</AccordionItem>
    </Accordion>
  )
}
