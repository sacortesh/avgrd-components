import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Label component inspired by WinForms Label control.
 * Displays static text content with optional styling.
 *
 * @element avgrd-label
 *
 * @slot - Default slot for label text content
 *
 * @csspart text - The text container element
 *
 * @example
 * ```html
 * <avgrd-label>Simple label</avgrd-label>
 * <avgrd-label size="lg" bold>Large Bold Label</avgrd-label>
 * <avgrd-label color="secondary">Secondary text</avgrd-label>
 * ```
 */
@customElement('avgrd-label')
export class AvgrdLabel extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-block;
      }

      .label {
        display: inline-block;
        font-family: var(--avgrd-font-family);
        line-height: 1.4;
        margin: 0;
        padding: 0;
        user-select: none;
      }

      /* Sizes */
      .label--size-xs {
        font-size: var(--avgrd-font-size-xs);
      }

      .label--size-sm {
        font-size: var(--avgrd-font-size-sm);
      }

      .label--size-md {
        font-size: var(--avgrd-font-size-md);
      }

      .label--size-lg {
        font-size: var(--avgrd-font-size-lg);
      }

      .label--size-xl {
        font-size: var(--avgrd-font-size-xl);
      }

      /* Colors */
      .label--color-primary {
        color: var(--avgrd-color-text-primary);
      }

      .label--color-secondary {
        color: var(--avgrd-color-text-secondary);
      }

      .label--color-disabled {
        color: var(--avgrd-color-text-disabled);
      }

      .label--color-accent {
        color: var(--avgrd-color-primary);
      }

      .label--color-success {
        color: var(--avgrd-color-success);
      }

      .label--color-warning {
        color: var(--avgrd-color-warning);
      }

      .label--color-error {
        color: var(--avgrd-color-error);
      }

      /* Font weight */
      .label--bold {
        font-weight: 600;
      }

      /* Text wrapping */
      .label--nowrap {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Alignment */
      :host([align='center']) {
        text-align: center;
      }

      :host([align='right']) {
        text-align: right;
      }

      /* Block display for full width */
      :host([block]) {
        display: block;
      }
    `,
  ];

  /**
   * Text content (alternative to slot)
   */
  @property({ type: String })
  text = '';

  /**
   * Font size
   */
  @property({ type: String, reflect: true })
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';

  /**
   * Text color variant
   */
  @property({ type: String, reflect: true })
  color: 'primary' | 'secondary' | 'disabled' | 'accent' | 'success' | 'warning' | 'error' = 'primary';

  /**
   * Whether text should be bold
   */
  @property({ type: Boolean, reflect: true })
  bold = false;

  /**
   * Prevent text wrapping
   */
  @property({ type: Boolean, reflect: true })
  nowrap = false;

  /**
   * Text alignment
   */
  @property({ type: String, reflect: true })
  align: 'left' | 'center' | 'right' = 'left';

  /**
   * Display as block (full width)
   */
  @property({ type: Boolean, reflect: true })
  block = false;

  /**
   * Associated form element ID (like HTML label's "for" attribute)
   */
  @property({ type: String })
  for = '';

  private handleClick(): void {
    if (this.for) {
      const target = document.getElementById(this.for);
      if (target) {
        target.focus();
        if ('click' in target && typeof target.click === 'function') {
          target.click();
        }
      }
    }
  }

  protected override render() {
    const classes = [
      'label',
      `label--size-${this.size}`,
      `label--color-${this.color}`,
      this.bold ? 'label--bold' : '',
      this.nowrap ? 'label--nowrap' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span
        class=${classes}
        part="text"
        @click=${this.handleClick}
        style=${this.for ? 'cursor: pointer;' : ''}
      >
        ${this.text || html`<slot></slot>`}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-label': AvgrdLabel;
  }
}
