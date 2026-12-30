import { Accordion } from '@/react/components/ui/Accordion'
import { AccordionItem } from '@/react/components/ui/AccordionItem'

export default function Multiple() {
  return (
    <Accordion multiple defaultValue={['design', 'engineering']} className="w-120 max-w-full">
      <AccordionItem value="design" title="What Init covers">IT operations, security, HR and finance.</AccordionItem>
      <AccordionItem value="engineering" title="Tools it works with">Okta, Jamf, Intune.</AccordionItem>
      <AccordionItem value="hardware" title="Network" disabled>Coming soon.</AccordionItem>
    </Accordion>
  )
}
