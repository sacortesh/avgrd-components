import { html, css, CSSResultGroup } from 'lit';
import { customElement } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Menu divider - a horizontal separator for menu sections.
 *
 * @element avgrd-menu-divider
 *
 * @example
 * ```html
 * <avgrd-menu-item>Cut</avgrd-menu-item>
 * <avgrd-menu-item>Copy</avgrd-menu-item>
 * <avgrd-menu-divider></avgrd-menu-divider>
 * <avgrd-menu-item>Delete</avgrd-menu-item>
 * ```
 */
@customElement('avgrd-menu-divider')
export class AvgrdMenuDivider extends AvgrdElement {
  static override styles: CSSResultGroup = [
    css`
      :host {
        display: block;
        height: 1px;
        margin: var(--avgrd-spacing-xs, 4px) 0;
        background-color: var(--avgrd-color-border, #d1d1d1);
      }
    `,
  ];

  protected override render() {
    return html``;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-menu-divider': AvgrdMenuDivider;
  }
}
