/**
 * <init-selection-bar>
 * @fires clear On the last button.
 * @slot (default) Small secondary buttons: what to do with the selected rows.
 */
export declare class SelectionBar extends HTMLElement {
  count: number;
  label: string;
  clear: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-selection-bar': SelectionBar;
  }
}
