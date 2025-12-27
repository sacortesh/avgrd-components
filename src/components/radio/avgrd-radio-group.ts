import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Radio group component for organizing radio buttons.
 *
 * @element avgrd-radio-group
 *
 * @slot - Radio button elements
 *
 * @fires avgrd-change - Fired when selection changes (bubbles from child radios)
 *
 * @example
 * ```html
 * <avgrd-radio-group name="color" label="Choose a color">
 *   <avgrd-radio value="red">Red</avgrd-radio>
 *   <avgrd-radio value="green">Green</avgrd-radio>
 *   <avgrd-radio value="blue" checked>Blue</avgrd-radio>
 * </avgrd-radio-group>
 * ```
 */
@customElement('avgrd-radio-group')
export class AvgrdRadioGroup extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      .radio-group {
        display: flex;
        flex-direction: column;
        gap: var(--avgrd-spacing-sm);
      }

      .radio-group--horizontal {
        flex-direction: row;
        flex-wrap: wrap;
        gap: var(--avgrd-spacing-md);
      }

      .radio-group__label {
        font-size: var(--avgrd-font-size-sm);
        font-weight: 600;
        color: var(--avgrd-color-text-primary);
        margin-bottom: var(--avgrd-spacing-xs);
      }

      .radio-group__options {
        display: flex;
        flex-direction: inherit;
        gap: inherit;
      }
    `,
  ];

  /**
   * Group name (applied to all child radios)
   */
  @property({ type: String })
  override name = '';

  /**
   * Optional label for the group
   */
  @property({ type: String })
  label = '';

  /**
   * Layout direction
   */
  @property({ type: String, reflect: true })
  direction: 'vertical' | 'horizontal' = 'vertical';

  override connectedCallback(): void {
    super.connectedCallback();
    this.updateChildNames();
  }

  protected override updated(): void {
    this.updateChildNames();
  }

  private updateChildNames(): void {
    if (!this.name) return;

    const radios = this.querySelectorAll('avgrd-radio');
    radios.forEach((radio) => {
      radio.setAttribute('name', this.name);
    });
  }

  /**
   * Get the currently selected value
   */
  public getValue(): string | null {
    const checked = this.querySelector('avgrd-radio[checked]') as HTMLElement | null;
    return checked?.getAttribute('value') || null;
  }

  /**
   * Set the selected value
   */
  public setValue(value: string): void {
    const radios = this.querySelectorAll('avgrd-radio');
    radios.forEach((radio) => {
      const radioEl = radio as any;
      radioEl.checked = radio.getAttribute('value') === value;
    });
  }

  protected override render() {
    const classes = [
      'radio-group',
      this.direction === 'horizontal' ? 'radio-group--horizontal' : '',
    ].filter(Boolean).join(' ');

    return html`
      <div class=${classes} role="radiogroup" aria-label=${this.label || this.name}>
        ${this.label ? html`<div class="radio-group__label">${this.label}</div>` : ''}
        <div class="radio-group__options">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-radio-group': AvgrdRadioGroup;
  }
}
