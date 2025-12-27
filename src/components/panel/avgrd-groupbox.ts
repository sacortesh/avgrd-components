import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * GroupBox component inspired by WinForms GroupBox control.
 * A panel with a titled border for grouping related controls.
 *
 * @element avgrd-groupbox
 *
 * @slot - Default slot for child elements
 *
 * @csspart fieldset - The fieldset container
 * @csspart legend - The legend/title element
 * @csspart content - The content wrapper
 *
 * @example
 * ```html
 * <avgrd-groupbox label="User Settings">
 *   <avgrd-textbox label="Username"></avgrd-textbox>
 *   <avgrd-textbox label="Email"></avgrd-textbox>
 * </avgrd-groupbox>
 * ```
 */
@customElement('avgrd-groupbox')
export class AvgrdGroupbox extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      .groupbox {
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        margin: 0;
        padding: 0;
        min-width: 0;
      }

      .groupbox--etched {
        border: 2px groove var(--avgrd-color-border);
      }

      .legend {
        padding: 0 var(--avgrd-spacing-sm);
        font-size: var(--avgrd-font-size-md);
        font-weight: 400;
        color: var(--avgrd-color-text-primary);
        margin-left: var(--avgrd-spacing-sm);
      }

      .content {
        padding: var(--avgrd-spacing-md);
      }

      /* Padding variants */
      .content--padding-none {
        padding: 0;
      }

      .content--padding-xs {
        padding: var(--avgrd-spacing-xs);
      }

      .content--padding-sm {
        padding: var(--avgrd-spacing-sm);
      }

      .content--padding-md {
        padding: var(--avgrd-spacing-md);
      }

      .content--padding-lg {
        padding: var(--avgrd-spacing-lg);
      }

      .content--padding-xl {
        padding: var(--avgrd-spacing-xl);
      }

      /* Layout helpers */
      .content--layout-flow {
        display: flex;
        flex-wrap: wrap;
        gap: var(--avgrd-spacing-sm);
      }

      .content--layout-stack-v {
        display: flex;
        flex-direction: column;
        gap: var(--avgrd-spacing-sm);
      }

      .content--layout-stack-h {
        display: flex;
        flex-direction: row;
        gap: var(--avgrd-spacing-sm);
      }

      /* Disabled state */
      :host([disabled]) .legend {
        color: var(--avgrd-color-text-disabled);
      }

      :host([disabled]) .groupbox {
        border-color: var(--avgrd-color-disabled-border);
      }
    `,
  ];

  /**
   * The title/label displayed in the groupbox border
   */
  @property({ type: String })
  label = '';

  /**
   * Border style
   */
  @property({ type: String, reflect: true })
  border: 'single' | 'etched' = 'single';

  /**
   * Padding size inside the groupbox
   */
  @property({ type: String, reflect: true })
  padding: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'md';

  /**
   * Layout mode for children
   */
  @property({ type: String, reflect: true })
  layout: 'default' | 'flow' | 'stack-v' | 'stack-h' = 'default';

  /**
   * Whether the groupbox and its contents are disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  protected override render() {
    const fieldsetClasses = [
      'groupbox',
      this.border === 'etched' ? 'groupbox--etched' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const contentClasses = [
      'content',
      `content--padding-${this.padding}`,
      this.layout !== 'default' ? `content--layout-${this.layout}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <fieldset class=${fieldsetClasses} part="fieldset" ?disabled=${this.disabled}>
        <legend class="legend" part="legend">${this.label}</legend>
        <div class=${contentClasses} part="content">
          <slot></slot>
        </div>
      </fieldset>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-groupbox': AvgrdGroupbox;
  }
}
