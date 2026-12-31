/**
 * <init-run-bars>

 */
export declare class RunBars extends HTMLElement {
  values: number[];
  label: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-run-bars': RunBars;
  }
}
