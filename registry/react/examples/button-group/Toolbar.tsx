import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, RowsIcon, SquaresFourIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { ButtonGroup } from '@/react/components/ui/ButtonGroup'

export default function Toolbar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ButtonGroup label="Pages">
        <Button variant="secondary" icon aria-label="Previous page"><CaretLeftIcon size={16} aria-hidden="true" /></Button>
        <Button variant="secondary" icon aria-label="Next page"><CaretRightIcon size={16} aria-hidden="true" /></Button>
      </ButtonGroup>
      <ButtonGroup label="View">
        <Button variant="secondary"><SquaresFourIcon size={16} aria-hidden="true" />Grid</Button>
        <Button variant="secondary"><RowsIcon size={16} aria-hidden="true" />Rows</Button>
      </ButtonGroup>
      <ButtonGroup label="Share">
        <Button variant="secondary">Share</Button>
        <Button variant="secondary" icon aria-label="Share options"><CaretDownIcon size={16} aria-hidden="true" /></Button>
      </ButtonGroup>
    </div>
  )
}
