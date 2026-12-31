/**
 * <init-chat-message>
 * @slot (default) The message, and buttons or a card under it.
 */
export declare class ChatMessage extends HTMLElement {
  from: "init" | "person";
  name?: string | undefined;
  time?: string | undefined;
  writing: boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-chat-message': ChatMessage;
  }
}
