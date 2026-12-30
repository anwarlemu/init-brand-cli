export default [
	{ example: 'Variants', hover: 'role=button[name="Start with one runbook"]', wait: 300, shot: true, label: 'hover lightens the primary fill' },
	{ example: 'Variants', hover: 'role=button[name="How it works"]', wait: 300, shot: true, label: 'hover lifts the secondary fill' },
	{ example: 'Variants', focus: 'role=button[name="Text us"]', key: 'Tab', label: 'Tab leaves the last button' },
	{ example: 'States', focus: 'role=link[name=/See a dry run/]', wait: 200, shot: true, label: 'a link takes focus with its ring' },
]
