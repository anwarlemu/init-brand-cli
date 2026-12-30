import { StampRow } from '@/react/components/visuals/StampRow'

export default function Pile() {
  return (
    <div className="w-140 max-w-full"><StampRow
      layout="pile"
      stamps={[
        { title: 'On a call with you', text: 'Init hops on a call with you and does the work.', art: 'voice' },
        { title: 'Simulate it first', art: 'peak' },
        { title: 'Work in parallel', art: 'field' },
      ]}
    /></div>
  )
}
