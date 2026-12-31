export interface SiteLink { label: string; href: string }
export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
/**
 * <init-site-header>

 */
export declare class SiteHeader extends HTMLElement {
  links: SiteLink[];
  actions: SiteAction[];
  homeHref: string;
  ground: "solid" | "clear";
}
declare global {
  interface HTMLElementTagNameMap {
    'init-site-header': SiteHeader;
  }
}
