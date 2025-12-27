import { html, css, CSSResultGroup, nothing } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';
import { focusStyles } from '../../styles/base';

/**
 * Textbox component inspired by WinForms TextBox control.
 *
 * @element avgrd-textbox
 *
 * @fires avgrd-input - Fired when the value changes during typing
 * @fires avgrd-change - Fired when the value changes and input loses focus
 *
 * @csspart input - The native input element
 * @csspart label - The label element (if label is provided)
 *
 * @example
 * ```html
 * <avgrd-textbox placeholder="Enter text..."></avgrd-textbox>
 * <avgrd-textbox label="Username" value="john"></avgrd-textbox>
 * <avgrd-textbox type="password" label="Password"></avgrd-textbox>
 * ```
 */
@customElement('avgrd-textbox')
export class AvgrdTextbox extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    focusStyles,
    css`
      :host {
        display: inline-block;
        min-width: 120px;
      }

      .textbox-wrapper {
        display: flex;
        flex-direction: column;
        gap: var(--avgrd-spacing-xs);
      }

      .label {
        font-size: var(--avgrd-font-size-sm);
        color: var(--avgrd-color-text-primary);
        user-select: none;
      }

      .input {
        box-sizing: border-box;
        width: 100%;
        min-height: 23px;
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-sm);
        font-family: inherit;
        font-size: var(--avgrd-font-size-md);
        color: var(--avgrd-color-text-primary);
        background-color: var(--avgrd-color-surface);
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        outline: none;
        transition: border-color var(--avgrd-transition-fast),
          box-shadow var(--avgrd-transition-fast);
      }

      .input::placeholder {
        color: var(--avgrd-color-text-secondary);
      }

      .input:hover:not(:disabled) {
        border-color: #adadad;
      }

      .input:focus {
        border-color: var(--avgrd-color-border-focus);
        box-shadow: 0 0 0 1px var(--avgrd-color-border-focus);
      }

      .input:disabled {
        background-color: var(--avgrd-color-disabled);
        border-color: var(--avgrd-color-disabled-border);
        color: var(--avgrd-color-text-disabled);
        cursor: not-allowed;
      }

      .input[readonly] {
        background-color: var(--avgrd-color-background);
      }

      /* Multiline textarea */
      .input--multiline {
        resize: vertical;
        min-height: 60px;
      }
    `,
  ];

  /**
   * The current value of the textbox
   */
  @property({ type: String })
  value = '';

  /**
   * Placeholder text shown when empty
   */
  @property({ type: String })
  placeholder = '';

  /**
   * Label text displayed above the input
   */
  @property({ type: String })
  label = '';

  /**
   * Input type: text, password, email, number, etc.
   */
  @property({ type: String })
  type: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' = 'text';

  /**
   * Whether the textbox is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  /**
   * Whether the textbox is read-only
   */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /**
   * Whether to render as multiline (textarea)
   */
  @property({ type: Boolean, reflect: true })
  multiline = false;

  /**
   * Maximum number of characters allowed
   */
  @property({ type: Number })
  maxlength?: number;

  /**
   * Number of rows for multiline mode
   */
  @property({ type: Number })
  rows = 3;

  @query('.input')
  private inputElement!: HTMLInputElement | HTMLTextAreaElement;

  private handleInput(e: Event): void {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.emit('avgrd-input', { value: this.value });
  }

  private handleChange(e: Event): void {
    const target = e.target as HTMLInputElement;
    this.value = target.value;
    this.emit('avgrd-change', { value: this.value });
  }

  /**
   * Focuses the input element
   */
  public override focus(options?: FocusOptions): void {
    this.inputElement?.focus(options);
  }

  /**
   * Selects all text in the input
   */
  public select(): void {
    this.inputElement?.select();
  }

  /**
   * Clears the input value
   */
  public clear(): void {
    this.value = '';
    this.emit('avgrd-input', { value: this.value });
  }

  protected override render() {
    const labelTemplate = this.label
      ? html`<label class="label" part="label">${this.label}</label>`
      : nothing;

    const inputTemplate = this.multiline
      ? html`
          <textarea
            part="input"
            class="input input--multiline"
            .value=${this.value}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            maxlength=${this.maxlength ?? nothing}
            rows=${this.rows}
            @input=${this.handleInput}
            @change=${this.handleChange}
          ></textarea>
        `
      : html`
          <input
            part="input"
            class="input"
            type=${this.type}
            .value=${this.value}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            maxlength=${this.maxlength ?? nothing}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        `;

    return html`
      <div class="textbox-wrapper">
        ${labelTemplate}
        ${inputTemplate}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-textbox': AvgrdTextbox;
  }
}
