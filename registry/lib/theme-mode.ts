export type ThemeMode = 'light' | 'dark'

export const THEME_KEY = 'init-theme'

export const THEME_SCRIPT = `(function(){var v=null;try{v=localStorage.getItem("${THEME_KEY}")}catch(e){}if(v!=="light"&&v!=="dark")v=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",v)})()`

let picked: ThemeMode | null = null
const mode = (v: string | null): ThemeMode | null => (v === 'light' || v === 'dark' ? v : null)
const light = () => matchMedia('(prefers-color-scheme: light)')
const usual = (): ThemeMode => (light().matches ? 'light' : 'dark')

function kept(): ThemeMode | null {
	try {
		return mode(localStorage.getItem(THEME_KEY))
	} catch {
		return picked
	}
}

function apply() {
	const next = kept() ?? usual()
	if (themeNow() === next) return
	document.documentElement.dataset.theme = next
}

function fade() {
	if (!document.startViewTransition || document.hidden) return apply()
	document.startViewTransition(apply).ready.catch(() => {})
}

export const themeNow = (): ThemeMode => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function flipTheme(smooth: boolean) {
	const next: ThemeMode = themeNow() === 'dark' ? 'light' : 'dark'
	picked = next === usual() ? null : next
	try {
		if (picked) localStorage.setItem(THEME_KEY, picked)
		else localStorage.removeItem(THEME_KEY)
	} catch {}
	if (smooth) fade()
	else apply()
}

export function watchTheme(changed: (theme: ThemeMode) => void): () => void {
	const system = light()
	const onStorage = (event: StorageEvent) => {
		if (event.key === THEME_KEY || event.key === null) apply()
	}
	const onShow = (event: PageTransitionEvent) => {
		if (event.persisted) apply()
	}
	const seen = new MutationObserver(() => changed(themeNow()))
	seen.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
	system.addEventListener('change', fade)
	addEventListener('storage', onStorage)
	addEventListener('pageshow', onShow)
	changed(themeNow())
	return () => {
		seen.disconnect()
		system.removeEventListener('change', fade)
		removeEventListener('storage', onStorage)
		removeEventListener('pageshow', onShow)
	}
}

export const THEME_SUN = 'M8 5.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5ZM8 2.25v1.25M8 12.5v1.25M2.25 8H3.5M12.5 8h1.25M3.93 3.93l.89.89M11.18 11.18l.89.89M3.93 12.07l.89-.89M11.18 4.82l.89-.89'
export const THEME_MOON = 'M12.75 9.7A5.25 5.25 0 0 1 6.3 3.25 5.25 5.25 0 1 0 12.75 9.7Z'
export const THEME_BUTTON = 'group/theme grid size-control-touch shrink-0 cursor-pointer place-items-center text-fg outline-none noscript:hidden'
export const THEME_FACE = 'grid size-6 place-items-center notch-check bg-action-glass transition-[background-color,scale] duration-160 ease-out group-hover/theme:bg-action-glass-hover group-active/theme:scale-95 group-focus-visible/theme:outline-2 group-focus-visible/theme:outline-edge-focus motion-reduce:group-active/theme:scale-100'
