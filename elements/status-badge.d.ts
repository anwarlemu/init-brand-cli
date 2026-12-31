export type Status = 'open' | 'progress' | 'waiting' | 'done' | 'failed' | 'off'
/**
 * <init-status-badge>

 */
export declare class StatusBadge extends HTMLElement {
  status: Status;
  label?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-status-badge': StatusBadge;
  }
}
