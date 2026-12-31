/**
 * <init-page-header>
 * @fires ask When that button is pressed.
 * @slot (default) Buttons before it.
 */
export declare class PageHeader extends HTMLElement {
  heading: string;
  parent?: { label: string; href: string; } | undefined;
  ask?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-page-header': PageHeader;
  }
}
