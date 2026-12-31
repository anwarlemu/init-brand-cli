export type SealKind = 'swirl' | 'net' | 'rays'
/**
 * <init-seal>

 */
export declare class Seal extends HTMLElement {
  kind: SealKind;
  heading: string;
  note?: string | undefined;
  turning: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-seal': Seal;
  }
}
