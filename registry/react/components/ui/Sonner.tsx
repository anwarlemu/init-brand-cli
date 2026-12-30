'use client'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { Toast } from '@/react/components/ui/Toast'
import { getToasts, subscribeToasts, toast, TOAST_MOST, type ToastData } from '@/lib/sonner'

export { toast } from '@/lib/sonner'

export interface ToasterProps {
  /** The region's name for assistive tech. */
  label?: string
}

const STEP = 100
const PEEK = 12
const GAP = 12

type Item = ToastData & { mounted: boolean, removed: boolean }

export function Toaster({ label = 'Notifications' }: ToasterProps) {
  const store = useSyncExternalStore(subscribeToasts, getToasts, getToasts)
  const [items, setItems] = useState<Item[]>([])
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const expanded = hovered || focused
  const [heights, setHeights] = useState<Record<number, number>>({})
  const nodes = useRef(new Map<number, HTMLElement>())
  const left = useRef(new Map<number, { left: number, shown: number }>())
  const last = useRef(new Map<number, string>())
  const exits = useRef(new Map<number, ReturnType<typeof setTimeout>>())
  const list = useRef<HTMLOListElement | null>(null)
  const held = useRef(false)
  held.current = expanded

  useEffect(() => {
    setItems((prev) => {
      const next: Item[] = prev.map((p) => {
        const t = store.find((s) => s.id === p.id)
        return t ? { ...t, mounted: p.mounted, removed: false } : { ...p, removed: true }
      })
      for (const t of store) if (!prev.some((p) => p.id === t.id)) next.push({ ...t, mounted: false, removed: false })
      return next
    })
  }, [store])

  useEffect(() => {
    if (focused && !list.current?.contains(document.activeElement)) setFocused(false)
    let frame = 0
    if (items.some((i) => !i.mounted && !i.removed)) {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => setItems((p) => p.map((i) => (i.removed ? i : { ...i, mounted: true }))))
      })
    }
    for (const i of items) {
      if (!i.removed || exits.current.has(i.id)) continue
      exits.current.set(i.id, setTimeout(() => {
        exits.current.delete(i.id)
        setItems((p) => p.filter((x) => x.id !== i.id))
      }, 160))
    }
    return () => cancelAnimationFrame(frame)
  }, [items])
  useEffect(() => () => { for (const t of exits.current.values()) clearTimeout(t) }, [])

  const count = store.length
  useEffect(() => {
    if (!count) return
    const timer = setInterval(() => {
      if (held.current || document.hidden) return
      for (const t of getToasts()) {
        const l = left.current.get(t.id)
        const now = !l || l.shown !== t.shown ? t.duration : l.left - STEP
        if (now <= 0) {
          left.current.delete(t.id)
          toast.dismiss(t.id)
        }
        else left.current.set(t.id, { left: now, shown: t.shown })
      }
    }, STEP)
    return () => clearInterval(timer)
  }, [count > 0]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!count) {
      setHovered(false)
      setFocused(false)
    }
  }, [count])

  useLayoutEffect(() => {
    const next: Record<number, number> = {}
    for (const [id, node] of nodes.current) next[id] = (node.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0
    if (Object.keys(next).length !== Object.keys(heights).length || Object.entries(next).some(([id, h]) => heights[Number(id)] !== h)) setHeights(next)
  })

  const showing = items.filter((i) => !i.removed).reverse()
  const front = showing[0] ? heights[showing[0].id] ?? 0 : 0
  const spread = showing.reduce((sum, i) => sum + (heights[i.id] ?? 0), 0) + Math.max(0, showing.length - 1) * GAP
  const height = !showing.length ? 0 : expanded ? spread : front + (Math.min(showing.length, TOAST_MOST) - 1) * PEEK

  function style(item: Item): CSSProperties {
    const i = showing.indexOf(item)
    if (item.removed || i < 0) return { transform: `${last.current.get(item.id) ?? 'translateY(0)'} translateY(50%)`, opacity: 0, zIndex: 0 }
    if (!item.mounted) return { transform: 'translateY(100%)', opacity: 0, zIndex: showing.length - i }
    const y = expanded ? -(showing.slice(0, i).reduce((sum, x) => sum + (heights[x.id] ?? 0), 0) + i * GAP) : -i * PEEK
    const transform = `translateY(${y}px) scale(${expanded ? 1 : 1 - i * 0.05})`
    last.current.set(item.id, transform)
    return { transform, opacity: i < TOAST_MOST ? 1 : 0, zIndex: showing.length - i, ...(!expanded && i > 0 && front ? { height: `${front}px`, overflow: 'hidden' } : {}) }
  }

  return (
    <>
      <style href="ds-sonner" precedence="ds">{css}</style>
      <section data-ds="sonner" aria-label={label} aria-live="polite">
        <ol
          ref={list}
          className="ds-sonner"
          style={{ height: `${height}px` }}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false) }}
        >
          {items.map((item) => (
            <li
              key={item.id}
              ref={(el) => { if (el) nodes.current.set(item.id, el); else nodes.current.delete(item.id) }}
              className="ds-sonner-toast"
              data-removed={item.removed || undefined}
              style={style(item)}
            >
              <Toast
                title={item.title}
                description={item.description}
                action={item.action && { label: item.action.label, onClick: () => { item.action?.onClick?.(); toast.dismiss(item.id) } }}
                onDismiss={() => toast.dismiss(item.id)}
              />
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

export default Toaster

const css = `
.ds-sonner { position: fixed; right: var(--ds-space-lg); bottom: calc(var(--ds-space-lg) + env(safe-area-inset-bottom)); z-index: 70; width: min(22.5rem, calc(100vw - 2 * var(--ds-space-lg))); margin: 0; padding: 0; list-style: none; }
.ds-sonner-toast { position: absolute; right: 0; bottom: 0; left: 0; transform-origin: 50% 100%; transition: transform var(--ds-duration-entrance) var(--ds-easing-out), opacity var(--ds-duration-entrance) var(--ds-easing-out); }
.ds-sonner-toast[data-removed] { pointer-events: none; transition-duration: var(--ds-duration-exit); }
@media (prefers-reduced-motion: reduce) {
  .ds-sonner-toast { transition: opacity var(--ds-duration-enter) var(--ds-easing-out); }
}
`
