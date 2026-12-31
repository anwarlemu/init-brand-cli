/**
 * <init-field>
 * @slot (default) The control: <init-input>, <init-textarea>, <init-native-select>, or any input.
 */
export declare class Field extends HTMLElement {
  label: string;
  description?: string | undefined;
  error?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-field': Field;
  }
}
