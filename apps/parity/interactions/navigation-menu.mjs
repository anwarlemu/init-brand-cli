export default [
	{ hover: 'role=button[name="Product"]', wait: 600, shot: true, label: 'the pointer rests on Product: its panel opens' },
	{ hover: 'role=link[name=/Results/]', wait: 300, shot: true, label: 'into the panel: a link fills' },
	{ hover: 'role=button[name="Company"]', wait: 400, shot: true, label: 'Company switches at once' },
	{ hover: 'role=link[name="Status"]', wait: 600, shot: true, label: 'leaving both closes it' },
	{ focus: 'role=button[name="Product"]', key: 'ArrowDown', wait: 300, shot: true, label: 'Down opens Product at once, focus on its first link' },
	{ key: 'Escape', wait: 300, label: 'Escape closes it, focus on Product' },
	{ key: 'ArrowRight', wait: 200, label: 'Right moves to Company' },
	{ key: 'ArrowRight', wait: 200, label: 'Right moves to Docs' },
	{ key: 'Enter', wait: 100, label: 'Enter follows the link' },
	{ clickAt: [1300, 600], wait: 300, label: 'away' },
	{ click: 'role=button[name="Company"]', wait: 500, shot: true, label: 'a click opens Company' },
	{ clickAt: [1300, 600], wait: 500, shot: true, label: 'a press outside closes it' },
]
