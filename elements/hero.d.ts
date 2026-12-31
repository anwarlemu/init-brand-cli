export interface SiteAction { label: string; href: string; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse' }
export type RibbonRoute = 'lead' | 'side' | 'cross' | 'rise' | 'close'
/**
 * <init-hero>
 * @slot (default) Above the words, at the top of the section (a header).
 */
export declare class Hero extends HTMLElement {
  heading: string;
  text?: string | undefined;
  actions: SiteAction[];
  logo: boolean;
  ribbon: "none" | RibbonRoute;
  clear: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-hero': Hero;
  }
}
