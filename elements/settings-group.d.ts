/**
 * <init-settings-group>
 * @slot (default) <init-settings-row> items.
 * @slot action A button beside the title.
 */
export declare class SettingsGroup extends HTMLElement {
  heading: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-settings-group': SettingsGroup;
  }
}
