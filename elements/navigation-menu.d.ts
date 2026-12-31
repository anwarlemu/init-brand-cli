export interface NavigationMenuEntry extends HTMLElement { focusTrigger(): void }
/**
 * <init-navigation-menu>
 * @slot (default) The entries: <init-navigation-menu-item>.
 */
export declare class NavigationMenu extends HTMLElement {
  label: string;
  active: Element | null;
  entries(): NavigationMenuEntry[];
  setActive(item: Element | null): void;
  move(from: Element, step: number): void;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-navigation-menu': NavigationMenu;
  }
}
