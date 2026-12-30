import { XIcon } from '@phosphor-icons/react/ssr'
import { Button } from '@/react/components/ui/Button'
import { cn } from '@/react/lib/cn'

export interface ToastProps {
  /** What happened, in a few words. */
  title: string
  /** A line under the title. */
  description?: string
  /** One button beside the text. */
  action?: { label: string, onClick?: () => void }
  /** Shows the close button; called when it is pressed. */
  onDismiss?: () => void
  className?: string
}

export function Toast({ title, description, action, onDismiss, className }: ToastProps) {
  return (
    <div data-ds="toast" className={cn('flex w-full items-start gap-3 relative plate-float rim-edge-float paper-surface-sheet p-4', className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="type-ui-strong text-fg">{title}</p>
        {description && <p className="type-ui text-fg-muted">{description}</p>}
      </div>
      {action && <Button size="sm" className="-my-1.5" onClick={action.onClick}>{action.label}</Button>}
      {onDismiss && (
        <button type="button" className="rounded-control -my-1.5 -mr-1.5 inline-flex size-control-sm shrink-0 cursor-pointer items-center justify-center text-fg-muted transition-[background-color,color] duration-160 ease-standard hover:bg-action-ghost-hover hover:text-fg" aria-label="Dismiss" onClick={onDismiss}>
          <XIcon size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export default Toast
