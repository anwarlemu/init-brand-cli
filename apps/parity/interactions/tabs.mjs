export default [
	{ example: 'Segmented', click: 'role=tab[name="People"]', wait: 300, shot: true, label: 'a click picks People and shows its panel' },
	{ example: 'Segmented', key: 'ArrowRight', wait: 300, shot: true, label: 'ArrowRight moves to Employees and selects it' },
	{ example: 'Line', click: 'role=tab[name="Changes"]', wait: 300, shot: true, label: 'the line moves to Changes' },
	{ example: 'Line', key: 'End', wait: 300, label: 'End skips the disabled tab to Notes' },
	{ example: 'Line', hover: 'role=tab[name="Notes"]', wait: 300, label: 'hover brightens a tab' },
]
