/**
 * <init-app-window>
 * @slot (default) What the window shows.
 * @slot end A status or a button at the bar's end.
 * @slot rail Down the left side (an <init-app-rail>).
 */
export declare class AppWindow extends HTMLElement {
  heading: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-app-window': AppWindow;
  }
}
