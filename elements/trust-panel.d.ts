export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
export interface TrustSeal { title: string; note?: string; kind?: SealKind; turning?: boolean }
export type SealKind = 'swirl' | 'net' | 'rays'
/**
 * <init-trust-panel>

 */
export declare class TrustPanel extends HTMLElement {
  heading: string;
  text?: string | undefined;
  action?: SiteAction | undefined;
  seals: TrustSeal[];
}
declare global {
  interface HTMLElementTagNameMap {
    'init-trust-panel': TrustPanel;
  }
}
