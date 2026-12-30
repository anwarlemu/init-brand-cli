export default [
	{ example: 'Faq', click: 'role=button[name="How does a runbook work?"]', wait: 400, shot: true, label: 'a press opens the row and closes the first' },
	{ example: 'Faq', click: 'role=button[name="How does a runbook work?"]', wait: 400, shot: true, label: 'a second press closes it' },
	{ example: 'Faq', focus: 'role=button[name="What is Init?"]', key: 'Tab', label: 'Tab moves to the next question' },
	{ example: 'Faq', hover: 'role=button[name="Who will I work with?"]', wait: 300, shot: true, label: 'hover changes the question' },
	{ example: 'Multiple', click: 'role=button[name="What Init covers"]', wait: 400, shot: true, label: 'closing one leaves the other open' },
]
