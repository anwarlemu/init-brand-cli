export type AvatarSize = 'sm' | 'md' | 'lg'
/**
 * <init-avatar>

 */
export declare class Avatar extends HTMLElement {
  name?: string | undefined;
  src?: string | undefined;
  size: AvatarSize;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-avatar': Avatar;
  }
}
