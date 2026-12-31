/**
 * <init-sidebar-link>
 * @slot (default) The label.
 * @slot icon A Phosphor icon.
 */
export declare class SidebarLink extends HTMLElement {
  href?: string | undefined;
  active: boolean;
  status?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-sidebar-link': SidebarLink;
  }
}
