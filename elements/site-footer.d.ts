export interface SiteLink { label: string; href: string }
/**
 * <init-site-footer>

 */
export declare class SiteFooter extends HTMLElement {
  links: SiteLink[];
  legal?: string | undefined;
  theme: boolean;
  wordmark: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-site-footer': SiteFooter;
  }
}
