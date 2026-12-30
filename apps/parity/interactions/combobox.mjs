export default [
	{ example: 'Category', click: 'role=button[name="Team"]', wait: 400, shot: true, label: 'a click opens the list, focus in the filter' },
	{ example: 'Category', key: 'ArrowDown', label: 'ArrowDown moves the highlight' },
	{ example: 'Category', key: 'ArrowDown', wait: 200, shot: true, label: 'ArrowDown again' },
	{ example: 'Category', type: 'lic', wait: 300, shot: true, label: 'typing filters to Licenses' },
	{ example: 'Category', key: 'Enter', wait: 400, shot: true, label: 'Enter picks it and closes' },
	{ example: 'Category', key: 'ArrowDown', wait: 400, label: 'ArrowDown on the trigger opens it on the pick' },
	{ example: 'Category', key: 'Escape', wait: 300, label: 'Escape closes it, focus on the trigger' },
	{ example: 'Format', click: 'role=button[name="Stage"]', wait: 400, shot: true, label: 'a click opens the listbox' },
	{ example: 'Format', key: 'd', wait: 200, label: 'd jumps to Draft' },
	{ example: 'Format', hover: 'role=option[name=/In review/]', wait: 300, shot: true, label: 'the pointer moves the highlight' },
	{ example: 'Format', key: 'Enter', wait: 400, shot: true, label: 'Enter picks and closes' },
]
