'use client'
import { useState } from 'react'
import { CaretDownIcon, CheckIcon } from '@phosphor-icons/react/ssr'
import { DropdownMenu } from '@/react/components/ui/DropdownMenu'
import { MenuItem } from '@/react/components/ui/MenuItem'
const orders = ['Newest', 'Longest running', 'Most runs']

export default function Sort() {
  const [order, setOrder] = useState('Newest')
  return (
    <div className="flex h-56 w-full items-start justify-center pt-2">
      <DropdownMenu label="Sort runbooks" width="200px" trigger={<><span>{`Sort: ${order}`}</span><CaretDownIcon size={16} aria-hidden="true" /></>}>
        {orders.map((o) => (
          <MenuItem key={o} role="menuitemradio" aria-checked={o === order} onSelect={() => setOrder(o)}>
            <span className="min-w-0 flex-1 truncate">{o}</span>
            {o === order && <CheckIcon size={16} className="shrink-0" aria-hidden="true" />}
          </MenuItem>
        ))}
      </DropdownMenu>
    </div>
  )
}
