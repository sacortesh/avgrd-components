import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Radio button component inspired by WinForms RadioButton control.
 *
 * @element avgrd-radio
 *
 * @fires avgrd-change - Fired when the radio is selected
 *
 * @csspart radio - The radio container
 * @csspart circle - The radio circle element
 * @csspart label - The label text
 *
 * @example
 * ```html
 * <avgrd-radio-group name="size">
 *   <avgrd-radio value="small">Small</avgrd-radio>
 *   <avgrd-radio value="medium" checked>Medium</avgrd-radio>
 *   <avgrd-radio value="large">Large</avgrd-radio>
 * </avgrd-radio-group>
 * ```
 */
@customElement('avgrd-radio')
export class AvgrdRadio extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-block;
      }

      .radio {
        display: inline-flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        cursor: pointer;
        user-select: none;
        font-family: var(--avgrd-font-family);
        font-size: var(--avgrd-font-size-md);
        color: var(--avgrd-color-text-primary);
      }

      .radio--disabled {
        cursor: not-allowed;
        color: var(--avgrd-color-text-disabled);
      }

      .radio__circle {
        position: relative;
        width: 16px;
        height: 16px;
        border: 1px solid var(--avgrd-color-border);
        border-radius: 50%;
        background-color: var(--avgrd-color-surface);
        transition: all var(--avgrd-transition-fast);
        flex-shrink: 0;
      }

      .radio:hover:not(.radio--disabled) .radio__circle {
        border-color: var(--avgrd-color-primary);
      }

      .radio--checked .radio__circle {
        border-color: var(--avgrd-color-primary);
      }

      .radio--disabled .radio__circle {
        background-color: var(--avgrd-color-disabled);
        border-color: var(--avgrd-color-disabled-border);
      }

      /* Inner dot */
      .radio__dot {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: var(--avgrd-color-primary);
        transition: transform var(--avgrd-transition-fast);
      }

      .radio--checked .radio__dot {
        transform: translate(-50%, -50%) scale(1);
      }

      .radio--disabled .radio__dot {
        background-color: var(--avgrd-color-text-disabled);
      }

      /* Hidden native input for accessibility */
      .radio__input {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      /* Focus ring */
      .radio__input:focus-visible + .radio__circle {
        outline: 2px solid var(--avgrd-color-border-focus);
        outline-offset: 2px;
      }

      .radio__label {
        line-height: 1.4;
      }
    `,
  ];

  /**
   * Whether the radio is checked
   */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /**
   * Whether the radio is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  /**
   * The value associated with the radio
   */
  @property({ type: String })
  value = '';

  /**
   * The name of the radio group
   */
  @property({ type: String })
  override name = '';

  private handleClick(): void {
    if (this.disabled || this.checked) return;

    // Uncheck siblings in the same group
    if (this.name) {
      const group = this.closest('avgrd-radio-group');
      const siblings = group
        ? group.querySelectorAll(`avgrd-radio[name="${this.name}"]`)
        : document.querySelectorAll(`avgrd-radio[name="${this.name}"]`);

      siblings.forEach((radio) => {
        if (radio !== this) {
          (radio as AvgrdRadio).checked = false;
        }
      });
    }

    this.checked = true;
    this.emit('avgrd-change', { checked: this.checked, value: this.value });
  }

  private handleKeydown(e: KeyboardEvent): void {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this.handleClick();
    }
  }

  protected override render() {
    const classes = [
      'radio',
      this.checked ? 'radio--checked' : '',
      this.disabled ? 'radio--disabled' : '',
    ].filter(Boolean).join(' ');

    return html`
      <label class=${classes} part="radio" @click=${this.handleClick}>
        <input
          type="radio"
          class="radio__input"
          .checked=${this.checked}
          ?disabled=${this.disabled}
          name=${this.name}
          value=${this.value}
          @keydown=${this.handleKeydown}
        />
        <span class="radio__circle" part="circle">
          <span class="radio__dot"></span>
        </span>
        <span class="radio__label" part="label">
          <slot></slot>
        </span>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-radio': AvgrdRadio;
  }
}
