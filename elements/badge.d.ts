export type BadgeVariant = 'default' | 'info' | 'success' | 'caution' | 'danger'
/**
 * <init-badge>
 * @slot (default) The word.
 */
export declare class Badge extends HTMLElement {
  variant: BadgeVariant;
  dot: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-badge': Badge;
  }
}
