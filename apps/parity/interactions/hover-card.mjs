export default [
	{ hover: 'role=link[name="Sam Lee"]', wait: 800, shot: true, label: 'the pointer rests: the card opens' },
	{ hover: 'text=IT manager at Acme.', wait: 400, shot: true, label: 'the pointer crosses into the card: it stays' },
	{ hover: 'text=Recent work', wait: 600, shot: true, label: 'leaving both closes it' },
	{ focus: 'role=link[name="Sam Lee"]', wait: 200, shot: true, label: 'keyboard focus opens it at once' },
	{ key: 'Escape', wait: 300, shot: true, label: 'Escape closes it, focus stays on the link' },
]
