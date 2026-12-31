export type ThreadArtKind = ThreadKind | WaveKind | 'curl'
export type ThreadKind = 'lock' | 'key' | 'laptop' | 'licenses' | 'servers'
export type WaveKind = 'voice' | 'field' | 'peak'
export type ThreadPart = SlabPart | RingPart | BarPart | MarkPart
export interface SlabPart { slab: { x?: number; y?: number; z?: number; w: number; h: number; d: number; cut?: number; face?: number; back?: number; gap?: number; slices?: number; row?: number; ticked?: boolean; mark?: 'square' | 'keyhole' | 'line' | 'none'; tilt?: number } }
export interface RingPart { ring: { x?: number; y?: number; r: number; tube: number; from?: number; to?: number; legs?: number; lines?: number } }
export interface BarPart { bar: { x?: number; z?: number; from: number; to: number; r: number; lines?: number } }
export interface MarkPart { line: { points: P3[] } }
export type P3 = [number, number, number]
/**
 * <init-thread-art>

 */
export declare class ThreadArt extends HTMLElement {
  art: ThreadArtKind;
  parts?: ThreadPart[] | undefined;
  turn: number;
  still: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-thread-art': ThreadArt;
  }
}
