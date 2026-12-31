/**
 * <init-empty>
 * @slot (default) The actions (buttons).
 * @slot icon A 20px Phosphor icon.
 */
export declare class Empty extends HTMLElement {
  heading: string;
  description?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-empty': Empty;
  }
}
