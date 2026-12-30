export default [
	{ example: 'Toolbar', click: 'role=button[name="Devices"]', wait: 300, shot: true, label: 'a click presses it' },
	{ example: 'Toolbar', focus: 'role=button[name="Access"]', key: 'Space', wait: 300, shot: true, label: 'Space lets the pressed one go' },
	{ example: 'Toolbar', hover: 'role=button[name="Saved only"]', wait: 300, shot: true, label: 'hover darkens the outline' },
]
