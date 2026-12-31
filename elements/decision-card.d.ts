export type Status = 'open' | 'progress' | 'waiting' | 'done' | 'failed' | 'off'
/**
 * <init-decision-card>
 * @fires name
 * @fires approve When the first button is pressed.
 * @fires deny When the second button is pressed.
 * @slot (default) What the change affects: rows, a table, a line of text.
 */
export declare class DecisionCard extends HTMLElement {
  heading: string;
  status: Status;
  statusLabel?: string | undefined;
  approve: string;
  deny: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-decision-card': DecisionCard;
  }
}
