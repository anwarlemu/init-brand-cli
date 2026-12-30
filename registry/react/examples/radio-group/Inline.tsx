import { RadioGroup } from '@/react/components/ui/RadioGroup'

export default function Inline() {
  return (
    <RadioGroup
      label="Sort runbooks"
      inline
      defaultValue="updated"
      options={[
        { value: 'updated', label: 'Updated' },
        { value: 'new', label: 'Newest' },
        { value: 'running', label: 'Longest running' },
      ]}
    />
  )
}
