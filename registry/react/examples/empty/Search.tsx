import { Button } from '@/react/components/ui/Button'
import { Empty } from '@/react/components/ui/Empty'

export default function Search() {
  return (
    <Empty className="max-w-160" title="Nothing matches that search." description="Try fewer words, or search a team instead of a person.">
      <Button variant="secondary">Clear filters</Button>
    </Empty>
  )
}
