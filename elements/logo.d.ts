export type LogoVariant = 'mark' | 'horizontal'
export type LogoTone = 'auto' | 'color' | 'ink' | 'white' | 'text'
export type LogoLoop = 'scan' | 'typing'
/**
 * <init-logo>

 */
export declare class Logo extends HTMLElement {
  variant: LogoVariant;
  tone: LogoTone;
  height: number;
  loop?: LogoLoop | undefined;
  label: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-logo': Logo;
  }
}
