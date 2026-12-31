export type ThreadArtKind = ThreadKind | WaveKind | 'curl'
export type ThreadKind = 'lock' | 'key' | 'laptop' | 'licenses' | 'servers'
export type WaveKind = 'voice' | 'field' | 'peak'
export type ThreadPart = SlabPart | RingPart | BarPart | MarkPart
export interface SlabPart { slab: { x?: number; y?: number; z?: number; w: number; h: number; d: number; cut?: number; face?: number; back?: number; gap?: number; slices?: number; row?: number; ticked?: boolean; mark?: 'square' | 'keyhole' | 'line' | 'none'; tilt?: number } }
export interface RingPart { ring: { x?: number; y?: number; r: number; tube: number; from?: number; to?: number; legs?: number; lines?: number } }
export interface BarPart { bar: { x?: number; z?: number; from: number; to: number; r: number; lines?: number } }
export interface MarkPart { line: { points: P3[] } }
export type P3 = [number, number, number]
export type StampTone = 'blue' | 'cream' | 'ink' | 'beige'
/**
 * <init-stamp>

 */
export declare class Stamp extends HTMLElement {
  heading: string;
  text?: string | undefined;
  art: ThreadArtKind;
  parts?: ThreadPart[] | undefined;
  tone: StampTone;
  lean: number;
  still: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-stamp': Stamp;
  }
}
