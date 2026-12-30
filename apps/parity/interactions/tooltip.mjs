export default [
	{ hover: 'role=button[name="Share"]', wait: 700, shot: true, label: 'the pointer rests: the name shows after the wait' },
	{ hover: 'role=button[name="Copy link"]', wait: 100, shot: true, label: 'moving along: the next shows at once' },
	{ click: 'role=button[name="Copy link"]', wait: 300, shot: true, label: 'a press hides it' },
	{ clickAt: [1300, 20], wait: 400, label: 'away from the row' },
	{ focus: 'role=button[name="Download"]', wait: 200, shot: true, label: 'keyboard focus shows it at once' },
	{ key: 'Tab', wait: 200, shot: true, label: 'Tab moves it to the next button' },
	{ key: 'Escape', wait: 300, shot: true, label: 'Escape hides it' },
]
