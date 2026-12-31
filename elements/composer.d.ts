/**
 * <init-composer>
 * @fires value-change While typing, with the text in detail.
 * @fires send With the message in detail, on the button or Enter.
 * @slot (default) Buttons under the field, on the left.
 */
export declare class Composer extends HTMLElement {
  label: string;
  action: string;
  value: string;
  busy: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-composer': Composer;
  }
}
