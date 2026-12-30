export default [
	{ example: 'App', click: 'role=link[name=/New hire setup/]', wait: 300, shot: true, label: 'a click picks the page' },
	{ example: 'App', hover: 'role=link[name=/Team/]', wait: 300, shot: true, label: 'hover fills a row' },
	{ example: 'App', click: 'role=button[name="Collapse sidebar"]', wait: 300, shot: true, label: 'the button folds the rail to icons' },
	{ example: 'App', key: 'Tab', wait: 200, shot: true, label: 'Tab moves to the first icon' },
	{ example: 'App', click: 'role=button[name="Expand sidebar"]', wait: 300, shot: true, label: 'and unfolds it' },
]
