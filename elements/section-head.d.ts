/**
 * <init-section-head>

 */
export declare class SectionHead extends HTMLElement {
  label?: string | undefined;
  heading: string;
  text?: string | undefined;
  layout: "stack" | "split";
  level: 1 | 2 | 3;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-section-head': SectionHead;
  }
}
