import type { Status } from '@/lib/status'

export const RAIL = [
	{ id: 'chat', label: 'Chat', href: '#chat' },
	{ id: 'inbox', label: 'Inbox', href: '#inbox', badge: 12 },
	{ id: 'tickets', label: 'Tickets', href: '#tickets', badge: 2 },
	{ id: 'runbooks', label: 'Runbooks', href: '#runbooks' },
	{ id: 'dashboards', label: 'Dashboards', href: '#dashboards' },
	{ id: 'settings', label: 'Settings', href: '#settings' },
]

export interface TicketRow { id: string; title: string; from: string; status: Status; priority: string; created: string; assignee: string }
export const TICKETS: TicketRow[] = [
	{ id: 'IT-1042', title: 'VPN access for a new laptop', from: 'Chat', status: 'progress', priority: 'High', created: '28 Aug', assignee: 'You' },
	{ id: 'IT-1041', title: 'Sales team can’t open the shared drive', from: 'Chat', status: 'waiting', priority: 'High', created: '28 Aug', assignee: 'Sam Lee' },
	{ id: 'IT-1040', title: 'Set up the design tools for a new designer', from: 'Web', status: 'open', priority: 'Normal', created: '28 Aug', assignee: '' },
	{ id: 'IT-1038', title: 'Meeting room controller is offline', from: 'Chat', status: 'progress', priority: 'Normal', created: '27 Aug', assignee: 'Alex Kim' },
	{ id: 'IT-1037', title: 'Remove a contractor’s access', from: 'Email', status: 'done', priority: 'Low', created: '27 Aug', assignee: 'Sam Lee' },
	{ id: 'IT-1036', title: 'Send a weekly inventory to a vendor mailbox', from: 'Email', status: 'done', priority: 'Normal', created: '26 Aug', assignee: 'You' },
	{ id: 'IT-1032', title: 'USB headset cuts out at the dispatch desk', from: 'Web', status: 'open', priority: 'Low', created: '26 Aug', assignee: '' },
]

export const CHAT_RIBBON = [{ x: 0.35, y: -0.12, w: 0.7 }, { x: 0.7, y: 0.14, w: 0.75 }, { x: 0.98, y: 0.5, w: 0.7 }, { x: 1.08, y: 1.05, w: 0.6 }]

export const CHAT = {
	title: 'New chat',
	find: 'Find a chat',
	recent: ['VPN group change', 'Morning shift handoff', 'Urgent contractor offboarding', 'Quarterly privileged access review'],
	head: 'Ask Init',
	text: 'It reads your team’s runbooks, runs them, and drafts new ones. You publish.',
	starters: ['Write a runbook', 'What can my team do here?', 'Run one'],
}
