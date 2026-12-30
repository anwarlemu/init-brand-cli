export type Status = 'open' | 'progress' | 'waiting' | 'done' | 'failed' | 'off'
export const STATUSES: Status[] = ['open', 'progress', 'waiting', 'done', 'failed', 'off']
export const STATUS: Record<Status, { word: string; tone: string; ring?: string; fill?: string; cut?: string }> = {
	open: { word: 'Open', tone: 'text-fg-muted', ring: 'M8 2.75a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5Z' },
	progress: { word: 'In progress', tone: 'text-fg-info', ring: 'M8 2.75a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5Z', fill: 'M8 5a3 3 0 0 1 0 6Z' },
	waiting: { word: 'Waiting', tone: 'text-fg-caution', ring: 'M8 2.75a5.25 5.25 0 1 1 0 10.5a5.25 5.25 0 0 1 0-10.5ZM6.75 6v4M9.25 6v4' },
	done: { word: 'Resolved', tone: 'text-fg-success', fill: 'M8 2a6 6 0 1 1 0 12a6 6 0 0 1 0-12Z', cut: 'M5.25 8.25 7.1 10l3.65-4' },
	failed: { word: 'Failed', tone: 'text-fg-danger', fill: 'M8 2a6 6 0 1 1 0 12a6 6 0 0 1 0-12Z', cut: 'm6 6 4 4m0-4-4 4' },
	off: { word: 'Off', tone: 'text-fg-faint', fill: 'M8 5.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z' },
}
