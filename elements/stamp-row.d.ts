export interface StampRowItem { title: string; text?: string; art?: ThreadArtKind; tone?: StampTone; lean?: number; still?: boolean }
export type ThreadArtKind = ThreadKind | WaveKind | 'curl'
export type ThreadKind = 'lock' | 'key' | 'laptop' | 'licenses' | 'servers'
export type WaveKind = 'voice' | 'field' | 'peak'
export type StampTone = 'blue' | 'cream' | 'ink' | 'beige'
/**
 * <init-stamp-row>

 */
export declare class StampRow extends HTMLElement {
  stamps: StampRowItem[];
  layout: "row" | "pile";
}
declare global {
  interface HTMLElementTagNameMap {
    'init-stamp-row': StampRow;
  }
}
