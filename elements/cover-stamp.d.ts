export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
/**
 * <init-cover-stamp>

 */
export declare class CoverStamp extends HTMLElement {
  heading: string;
  action?: SiteAction | undefined;
  still: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-cover-stamp': CoverStamp;
  }
}
