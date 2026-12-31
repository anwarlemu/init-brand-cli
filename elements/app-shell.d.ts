/**
 * <init-app-shell>
 * @slot (default) The page, on the glass pane.
 * @slot rail Down the left side, on the wash (an <init-app-rail>). Hidden on a phone.
 */
export declare class AppShell extends HTMLElement {

}
declare global {
  interface HTMLElementTagNameMap {
    'init-app-shell': AppShell;
  }
}
