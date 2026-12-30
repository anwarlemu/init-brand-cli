export default [
	{ example: 'Brief', click: 'role=textbox[name="Runbook steps"]', type: 'Reset the password, then tell the person.', wait: 300, shot: true, label: 'typing, with the focus line' },
	{ example: 'Invalid', focus: 'role=textbox[name="Note"]', key: 'Tab', label: 'Tab leaves the field' },
]
