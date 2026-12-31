/**
 * <init-settings-row>
 * @slot (default) The control: a button, a switch, a select, a value.
 */
export declare class SettingsRow extends HTMLElement {
  label: string;
  text?: string | undefined;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-settings-row': SettingsRow;
  }
}
