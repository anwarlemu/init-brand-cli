declare module 'virtual:tw' {
	import type { CSSResult } from 'lit'
	const styles: CSSResult
	export default styles
}

declare module 'virtual:ds-base' {
	import type { CSSResult } from 'lit'
	const styles: CSSResult
	export default styles
}

declare module 'virtual:ds-properties' {
	const properties: PropertyDefinition[]
	export default properties
}

declare module 'virtual:icon/*' {
	const body: string
	export default body
}
