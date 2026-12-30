import { NavigationMenu } from '@/react/components/ui/NavigationMenu'
import { NavigationMenuItem } from '@/react/components/ui/NavigationMenuItem'
import { NavigationMenuLink } from '@/react/components/ui/NavigationMenuLink'
const work = [
  { title: 'How it works', description: 'What Init does with a request.' },
  { title: 'Results', description: 'Teams that handed work to Init.' },
  { title: 'Pricing', description: 'What each plan includes.' },
  { title: 'Questions', description: 'Answers before you start.' },
]
const team = [
  { title: 'Careers', description: 'Open roles.' },
  { title: 'Security', description: 'How Init keeps data safe.' },
  { title: 'Get early access', description: 'Init starts taking requests.' },
]

export default function Site() {
  return (
    <div className="min-h-80">
      <NavigationMenu label="Site">
        <NavigationMenuItem label="Product" width="440px">
          <div className="grid gap-1 sm:grid-cols-2">
            {work.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="Company" width="280px">
          <div className="grid gap-1">
            {team.map((l) => <NavigationMenuLink key={l.title} href="#" title={l.title} description={l.description} />)}
          </div>
        </NavigationMenuItem>
        <NavigationMenuItem label="Docs" href="#" />
        <NavigationMenuItem label="Status" href="#" />
      </NavigationMenu>
    </div>
  )
}
