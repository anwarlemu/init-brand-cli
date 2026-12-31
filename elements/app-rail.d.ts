export interface AppRailItem { id: string; label: string; href: string; badge?: number }
/**
 * <init-app-rail>
 * @slot (default) At the bottom: search, the person.
 * @slot icon-<id> The 20px Phosphor icon of the page with that id.
 */
export declare class AppRail extends HTMLElement {
  items: AppRailItem[];
  current?: string | undefined;
  homeHref: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-app-rail': AppRail;
  }
}
