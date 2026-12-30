'use client'
import { Calendar } from '@/react/components/ui/Calendar'

export default function Window() {
  return <Calendar label="Start date" weekStartsOn={1} defaultValue={new Date(2026, 10, 24)} min={new Date(2026, 10, 9)} max={new Date(2026, 11, 11)} disabled={(d) => d.getDay() === 0} />
}
