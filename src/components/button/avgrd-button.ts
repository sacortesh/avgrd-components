import { html, css, CSSResultGroup, PropertyValues } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';
import { focusStyles, interactiveStyles } from '../../styles/base';

/**
 * Button component inspired by WinForms Button control.
 *
 * @element avgrd-button
 *
 * @fires click - Fired when the button is clicked
 *
 * @csspart button - The native button element
 *
 * @example
 * ```html
 * <avgrd-button>Click me</avgrd-button>
 * <avgrd-button variant="primary">Submit</avgrd-button>
 * <avgrd-button variant="flat">Cancel</avgrd-button>
 * ```
 */
@customElement('avgrd-button')
export class AvgrdButton extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    focusStyles,
    interactiveStyles,
    css`
      :host {
        display: inline-block;
      }

      .button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--avgrd-spacing-sm);
        min-width: 75px;
        min-height: 23px;
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-md);
        font-family: inherit;
        font-size: var(--avgrd-font-size-md);
        line-height: 1;
        text-align: center;
        white-space: nowrap;
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        cursor: pointer;
        transition: all var(--avgrd-transition-fast);
      }

      /* Default variant - standard WinForms button */
      .button--default {
        background-color: var(--avgrd-color-surface);
        color: var(--avgrd-color-text-primary);
        border-color: var(--avgrd-color-border);
      }

      .button--default:hover:not(:disabled) {
        background-color: #e5e5e5;
        border-color: #adadad;
      }

      .button--default:active:not(:disabled) {
        background-color: #ccc;
        border-color: #8c8c8c;
      }

      /* Primary variant - emphasized action */
      .button--primary {
        background-color: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
        border-color: var(--avgrd-color-primary);
      }

      .button--primary:hover:not(:disabled) {
        background-color: var(--avgrd-color-primary-hover);
        border-color: var(--avgrd-color-primary-hover);
      }

      .button--primary:active:not(:disabled) {
        background-color: var(--avgrd-color-primary-active);
        border-color: var(--avgrd-color-primary-active);
      }

      /* Flat variant - minimal styling */
      .button--flat {
        background-color: transparent;
        color: var(--avgrd-color-text-primary);
        border-color: transparent;
      }

      .button--flat:hover:not(:disabled) {
        background-color: rgba(0, 0, 0, 0.05);
      }

      .button--flat:active:not(:disabled) {
        background-color: rgba(0, 0, 0, 0.1);
      }

      /* Disabled state */
      .button:disabled {
        background-color: var(--avgrd-color-disabled);
        color: var(--avgrd-color-text-disabled);
        border-color: var(--avgrd-color-disabled-border);
        cursor: not-allowed;
      }

      /* Focus state */
      .button:focus-visible {
        outline: 2px solid var(--avgrd-color-border-focus);
        outline-offset: 2px;
      }
    `,
  ];

  /**
   * Button variant: 'default', 'primary', or 'flat'
   */
  @property({ type: String, reflect: true })
  variant: 'default' | 'primary' | 'flat' = 'default';

  /**
   * Button type for form submission
   */
  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  /**
   * Whether the button is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  protected override firstUpdated(_changedProperties: PropertyValues): void {
    super.firstUpdated(_changedProperties);
  }

  private handleClick(e: Event): void {
    if (this.disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    this.emit('avgrd-click');
  }

  protected override render() {
    return html`
      <button
        part="button"
        class="button button--${this.variant} interactive"
        type=${this.type}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-button': AvgrdButton;
  }
}
