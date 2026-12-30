export default [
	{ example: 'States', click: 'text=Email me when a run ends', wait: 400, shot: true, label: 'a press on the label checks it' },
	{ example: 'States', focus: 'role=checkbox[name="Show finished runbooks"]', key: 'Space', wait: 400, shot: true, label: 'Space unchecks it' },
	{ example: 'States', hover: 'text=I agree to the terms', wait: 300, label: 'hover over the invalid box' },
	{ example: 'Group', click: 'role=checkbox[name="All teams"]', wait: 400, shot: true, label: 'the parent turns every team on' },
	{ example: 'Group', click: 'role=checkbox[name="Devices"]', wait: 400, shot: true, label: 'one off: the parent shows a bar' },
]
