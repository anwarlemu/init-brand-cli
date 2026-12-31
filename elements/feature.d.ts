/**
 * <init-feature>
 * @slot (default) The picture: a window, a stamp, a chat.
 */
export declare class Feature extends HTMLElement {
  number?: number | undefined;
  label?: string | undefined;
  heading: string;
  text?: string | undefined;
  points: string[];
  flip: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-feature': Feature;
  }
}
