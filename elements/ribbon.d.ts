export type RibbonRoute = 'lead' | 'side' | 'cross' | 'rise' | 'close'
export interface RibbonPoint { x: number; y: number; w: number }
/**
 * <init-ribbon>

 */
export declare class Ribbon extends HTMLElement {
  route: RibbonRoute | "page";
  points?: RibbonPoint[] | undefined;
  day: boolean;
  grain: boolean;
  interactive: boolean;
  still: boolean;
  threads?: number | undefined;
  scale: number;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-ribbon': Ribbon;
  }
}
