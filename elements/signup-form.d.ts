/**
 * <init-signup-form>
 * @fires signup With { email, waitUntil(promise) } in detail. A rejected promise shows its message.
 */
export declare class SignupForm extends HTMLElement {
  label: string;
  placeholder: string;
  action: string;
  done: string;
}
declare global {
  interface HTMLElementTagNameMap {
    'init-signup-form': SignupForm;
  }
}
