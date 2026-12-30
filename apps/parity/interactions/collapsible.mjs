export default [
	{ example: 'Filters', click: 'role=button[name="More filters"]', wait: 400, shot: true, label: 'a press opens it' },
	{ example: 'Filters', click: 'role=button[name="More filters"]', wait: 400, shot: true, label: 'a second press closes it' },
	{ example: 'Filters', focus: 'role=button[name="More filters"]', key: 'Enter', wait: 100, shot: true, label: 'Enter opens it at once' },
	{ example: 'Runbooks', click: 'role=button[name="Show fewer runbooks"]', wait: 400, shot: true, label: 'closing it changes the words' },
]
