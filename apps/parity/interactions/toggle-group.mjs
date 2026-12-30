export default [
	{ example: 'Teams', click: 'role=button[name="Licenses"]', wait: 300, shot: true, label: 'a click adds a team' },
	{ example: 'Teams', click: 'role=button[name="Large"]', wait: 300, shot: true, label: 'one grid size at a time' },
	{ example: 'Teams', focus: 'role=button[name="Access"]', key: 'Enter', wait: 300, label: 'Enter lets a team go' },
]
