'use client'
import { useState } from 'react'
import { CopyIcon, DownloadSimpleIcon, FolderPlusIcon, LinkIcon, TrashIcon, UserPlusIcon } from '@phosphor-icons/react/ssr'
import { Menubar } from '@/react/components/ui/Menubar'
import { MenubarItem } from '@/react/components/ui/MenubarItem'
import { MenubarLabel } from '@/react/components/ui/MenubarLabel'
import { MenubarMenu } from '@/react/components/ui/MenubarMenu'
import { MenubarSeparator } from '@/react/components/ui/MenubarSeparator'
const sorts = [{ id: 'newest', label: 'Newest first' }, { id: 'longest', label: 'Longest running' }, { id: 'comments', label: 'Most steps' }] as const

export default function Runbook() {
  const [sort, setSort] = useState<'newest' | 'longest' | 'comments'>('newest')
  return (
    <div className="min-h-72">
      <Menubar label="Runbook">
        <MenubarMenu label="Runbook">
          <MenubarItem shortcut="⌘N"><FolderPlusIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />New runbook</MenubarItem>
          <MenubarItem><CopyIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Duplicate</MenubarItem>
          <MenubarItem><DownloadSimpleIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Export as PDF</MenubarItem>
          <MenubarSeparator />
          <MenubarItem danger><TrashIcon size={16} className="shrink-0" aria-hidden="true" />Archive runbook</MenubarItem>
        </MenubarMenu>
        <MenubarMenu label="View">
          <MenubarLabel>Sort runs</MenubarLabel>
          {sorts.map((s) => (
            <MenubarItem key={s.id} role="menuitemradio" checked={sort === s.id} onSelect={() => setSort(s.id)}>{s.label}</MenubarItem>
          ))}
        </MenubarMenu>
        <MenubarMenu label="Share">
          <MenubarItem><LinkIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Copy link</MenubarItem>
          <MenubarItem><UserPlusIcon size={16} className="shrink-0 text-fg-muted" aria-hidden="true" />Invite a teammate</MenubarItem>
        </MenubarMenu>
      </Menubar>
    </div>
  )
}
