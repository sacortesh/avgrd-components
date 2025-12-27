import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * StatusBarItem component for displaying individual status items.
 * Used within AvgrdStatusbar to show status information.
 *
 * @element avgrd-statusbar-item
 *
 * @slot - Default slot for item content
 * @slot icon - Slot for an icon before the text
 *
 * @csspart container - The item container
 * @csspart icon - The icon container
 * @csspart text - The text container
 *
 * @fires avgrd-click - Fired when the item is clicked (if clickable)
 *
 * @example
 * ```html
 * <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
 * <avgrd-statusbar-item clickable>Ln 1, Col 1</avgrd-statusbar-item>
 * <avgrd-statusbar-item icon="info">Connected</avgrd-statusbar-item>
 * ```
 */
@customElement('avgrd-statusbar-item')
export class AvgrdStatusbarItem extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
      }

      .item {
        display: inline-flex;
        align-items: center;
        gap: var(--avgrd-spacing-xs);
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-sm);
        font-family: var(--avgrd-font-family);
        font-size: inherit;
        color: inherit;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        border-radius: var(--avgrd-border-radius-sm);
        transition: background var(--avgrd-transition-fast);
      }

      .item--clickable {
        cursor: pointer;
      }

      .item--clickable:hover {
        background: rgba(0, 0, 0, 0.1);
      }

      :host-context(avgrd-statusbar[variant='primary']) .item--clickable:hover,
      :host-context(avgrd-statusbar[variant='dark']) .item--clickable:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .item__icon {
        display: flex;
        align-items: center;
        font-size: 1em;
      }

      .item__text {
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* Separator style */
      :host([separator])::after {
        content: '';
        width: 1px;
        height: 14px;
        margin-left: var(--avgrd-spacing-sm);
        background: currentColor;
        opacity: 0.3;
      }

      /* Icon indicators */
      .item--success .item__icon {
        color: var(--avgrd-color-success);
      }

      .item--warning .item__icon {
        color: var(--avgrd-color-warning);
      }

      .item--error .item__icon {
        color: var(--avgrd-color-error);
      }

      .item--info .item__icon {
        color: var(--avgrd-color-info);
      }
    `,
  ];

  /**
   * Text content (alternative to slot)
   */
  @property({ type: String })
  text = '';

  /**
   * Whether the item is clickable
   */
  @property({ type: Boolean, reflect: true })
  clickable = false;

  /**
   * Show separator after this item
   */
  @property({ type: Boolean, reflect: true })
  separator = false;

  /**
   * Status indicator type (affects icon color)
   */
  @property({ type: String, reflect: true })
  status: 'none' | 'success' | 'warning' | 'error' | 'info' = 'none';

  /**
   * Maximum width for the item (useful for variable content)
   */
  @property({ type: String })
  maxWidth = '';

  private handleClick(e: MouseEvent): void {
    if (this.clickable) {
      this.emit('avgrd-click', { originalEvent: e });
    }
  }

  protected override render() {
    const classes = [
      'item',
      this.clickable ? 'item--clickable' : '',
      this.status !== 'none' ? `item--${this.status}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const style = this.maxWidth ? `max-width: ${this.maxWidth}` : '';

    return html`
      <div
        class=${classes}
        part="container"
        style=${style}
        @click=${this.handleClick}
      >
        <span class="item__icon" part="icon">
          <slot name="icon"></slot>
        </span>
        <span class="item__text" part="text">
          ${this.text || html`<slot></slot>`}
        </span>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-statusbar-item': AvgrdStatusbarItem;
  }
}
