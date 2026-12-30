import type { SiteAction, SiteLink } from '@/lib/site'
import type { ThreadArtKind } from '@/lib/thread-art'

const START: SiteAction[] = [{ label: 'Book a demo', href: '#join' }, { label: 'Get early access', href: '#join' }]

export const HOME = {
	hero: { title: 'Your next\nIT hire is AI.', text: 'Meet Init, an AI coworker that understands your company’s systems, takes on complex IT work, and finds problems before they reach your team.', actions: START },
	uses: {
		label: 'Use cases',
		title: 'What you can\nhand to Init.',
		stamps: [
			{ title: 'IT security', text: 'Renews certificates before they expire.', art: 'lock' as ThreadArtKind },
			{ title: 'Access', text: 'Lets people back in, day or night.', art: 'key' as ThreadArtKind },
			{ title: 'Devices', text: 'Sets up laptops before day one.', art: 'laptop' as ThreadArtKind },
			{ title: 'Licenses', text: 'Frees the seats nobody uses.', art: 'licenses' as ThreadArtKind },
			{ title: 'Servers', text: 'Moves everything off, then shuts it down.', art: 'servers' as ThreadArtKind },
		],
	},
	cause: { label: 'Root cause', title: 'Fixes it like an engineer,\nbefore the next ticket.', text: 'One person can’t connect to the VPN. Init digs in, finds an expired certificate, then checks who’s next. It renews the other 39 before they expire, so your team never gets those tickets.', start: 'One ticket.', end: 'One expired certificate.' },
	chat: {
		label: 'Teams and Slack',
		title: 'You can close the chat now.',
		text: 'Give Init a project in Teams or Slack and get back to yours. It keeps working across your systems and checks in when it needs a decision.',
		window: 'Design',
		ask: { name: 'Sam Lee', time: '10:12', text: 'Can you buy 20 more design seats for the new team?' },
		reply: { time: '10:13', text: 'We’re still paying for 23 seats assigned to people who’ve left. Want me to use those first?', action: 'Yes, please.' },
	},
	runbook: {
		label: 'Automations',
		title: 'Hand Init a runbook, like any new hire.',
		text: 'Describe the job in a sentence. Init drafts the runbook with your SOPs, scripts and logins, and you publish it.',
		window: 'New hire setup',
		steps: ['Look up the new hire in the people directory', 'Create the account in the department’s unit', 'Assign the baseline groups', 'Reserve a laptop and scope its enrollment', 'Send the first-day checklist'],
	},
	change: {
		label: 'Change management',
		title: 'Dry run every change before it goes live.',
		text: 'Init tries the change on a copy of your company first and shows you who it would affect. Nothing goes live until you approve it.',
		window: 'Init',
		card: 'Only company laptops can sign in',
		head: ['Team', 'Today', 'After the change'],
		rows: [['Finance', 'Signs in', 'Signs in'], ['Sales', 'Signs in', 'Signs in'], ['Design', 'Signs in', 'Signs in'], ['Field team', 'Signs in', 'Locked out']],
	},
	trust: { title: 'Built to pass your security review.', text: 'SOC 2 Type 1, GDPR and HIPAA reports are in the Trust Center. Init is penetration tested by an independent firm, with zero data retention at every AI model provider.', action: { label: 'Trust Center', href: '#trust' } as SiteAction, seals: [{ title: 'SOC 2', note: 'Type 1' }, { title: 'GDPR', note: 'Assessed' }, { title: 'HIPAA', note: 'Assessed' }] },
	join: {
		title: 'What would you\ngive Init on day one?',
		text: 'Bring a project your IT team has been meaning to get to. We’ll walk through how Init would tackle it, from the first message in Teams or Slack to the last sign-off.',
		stamps: [
			{ title: 'On a call with you', text: 'When a request is easier to show than type, Init hops on a call with you and does the work.', art: 'voice' as ThreadArtKind },
			{ title: 'Simulate it first', art: 'peak' as ThreadArtKind },
			{ title: 'Work in parallel', art: 'field' as ThreadArtKind },
		],
	},
	close: { title: 'Great infrastructure\nis invisible.' },
	footer: { legal: '© 2026 Init', links: ['Careers', 'Investors', 'Terms', 'Privacy', 'Security', 'Trust Center', 'Support'].map((label): SiteLink => ({ label, href: '#' })) },
}
