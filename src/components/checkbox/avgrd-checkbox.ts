import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Checkbox component inspired by WinForms CheckBox control.
 *
 * @element avgrd-checkbox
 *
 * @fires avgrd-change - Fired when the checked state changes
 *
 * @csspart checkbox - The checkbox container
 * @csspart box - The checkbox box element
 * @csspart label - The label text
 *
 * @example
 * ```html
 * <avgrd-checkbox>Remember me</avgrd-checkbox>
 * <avgrd-checkbox checked>Enabled by default</avgrd-checkbox>
 * <avgrd-checkbox indeterminate>Mixed state</avgrd-checkbox>
 * ```
 */
@customElement('avgrd-checkbox')
export class AvgrdCheckbox extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-block;
      }

      .checkbox {
        display: inline-flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        cursor: pointer;
        user-select: none;
        font-family: var(--avgrd-font-family);
        font-size: var(--avgrd-font-size-md);
        color: var(--avgrd-color-text-primary);
      }

      .checkbox--disabled {
        cursor: not-allowed;
        color: var(--avgrd-color-text-disabled);
      }

      .checkbox__box {
        position: relative;
        width: 16px;
        height: 16px;
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        background-color: var(--avgrd-color-surface);
        transition: all var(--avgrd-transition-fast);
        flex-shrink: 0;
      }

      .checkbox:hover:not(.checkbox--disabled) .checkbox__box {
        border-color: var(--avgrd-color-primary);
      }

      .checkbox--checked .checkbox__box,
      .checkbox--indeterminate .checkbox__box {
        background-color: var(--avgrd-color-primary);
        border-color: var(--avgrd-color-primary);
      }

      .checkbox--disabled .checkbox__box {
        background-color: var(--avgrd-color-disabled);
        border-color: var(--avgrd-color-disabled-border);
      }

      .checkbox--checked.checkbox--disabled .checkbox__box,
      .checkbox--indeterminate.checkbox--disabled .checkbox__box {
        background-color: var(--avgrd-color-text-disabled);
        border-color: var(--avgrd-color-text-disabled);
      }

      /* Checkmark */
      .checkbox__check {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 10px;
        height: 10px;
        opacity: 0;
      }

      .checkbox--checked .checkbox__check {
        opacity: 1;
      }

      .checkbox__check::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 3px;
        height: 6px;
        border: solid var(--avgrd-color-text-on-primary);
        border-width: 0 2px 2px 0;
        transform: translate(-50%, -60%) rotate(45deg);
      }

      /* Indeterminate mark */
      .checkbox__indeterminate {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 8px;
        height: 2px;
        background-color: var(--avgrd-color-text-on-primary);
        opacity: 0;
      }

      .checkbox--indeterminate .checkbox__indeterminate {
        opacity: 1;
      }

      /* Hidden native input for accessibility */
      .checkbox__input {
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
      .checkbox__input:focus-visible + .checkbox__box {
        outline: 2px solid var(--avgrd-color-border-focus);
        outline-offset: 2px;
      }

      .checkbox__label {
        line-height: 1.4;
      }
    `,
  ];

  /**
   * Whether the checkbox is checked
   */
  @property({ type: Boolean, reflect: true })
  checked = false;

  /**
   * Whether the checkbox is in indeterminate state
   */
  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  /**
   * Whether the checkbox is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  /**
   * The value associated with the checkbox
   */
  @property({ type: String })
  value = '';

  private handleClick(): void {
    if (this.disabled) return;

    this.indeterminate = false;
    this.checked = !this.checked;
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
      'checkbox',
      this.checked ? 'checkbox--checked' : '',
      this.indeterminate ? 'checkbox--indeterminate' : '',
      this.disabled ? 'checkbox--disabled' : '',
    ].filter(Boolean).join(' ');

    return html`
      <label class=${classes} part="checkbox" @click=${this.handleClick}>
        <input
          type="checkbox"
          class="checkbox__input"
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          @keydown=${this.handleKeydown}
        />
        <span class="checkbox__box" part="box">
          <span class="checkbox__check"></span>
          <span class="checkbox__indeterminate"></span>
        </span>
        <span class="checkbox__label" part="label">
          <slot></slot>
        </span>
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-checkbox': AvgrdCheckbox;
  }
}
