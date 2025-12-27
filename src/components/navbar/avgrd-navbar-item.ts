import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Navbar item - a flat button for navigation sections.
 *
 * @element avgrd-navbar-item
 *
 * @slot - Item label content
 *
 * @fires avgrd-select - Fired when the item is clicked
 *
 * @csspart button - The button element
 *
 * @example
 * ```html
 * <avgrd-navbar-item>Dashboard</avgrd-navbar-item>
 * <avgrd-navbar-item active>Settings</avgrd-navbar-item>
 * <avgrd-navbar-item icon="gear">Preferences</avgrd-navbar-item>
 * ```
 */
@customElement('avgrd-navbar-item')
export class AvgrdNavbarItem extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-block;
      }

      .nav-item {
        display: inline-flex;
        align-items: center;
        gap: var(--avgrd-spacing-xs);
        height: 28px;
        padding: 0 var(--avgrd-spacing-md);
        font-family: inherit;
        font-size: var(--avgrd-font-size-sm);
        color: var(--avgrd-color-text-primary);
        background-color: transparent;
        border: none;
        border-radius: var(--avgrd-radius-sm);
        cursor: pointer;
        transition: background-color var(--avgrd-transition-fast);
        white-space: nowrap;
      }

      .nav-item:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }

      .nav-item:active {
        background-color: rgba(0, 0, 0, 0.1);
      }

      .nav-item--active {
        background-color: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
      }

      .nav-item--active:hover {
        background-color: var(--avgrd-color-primary-hover);
      }

      .nav-item--active:active {
        background-color: var(--avgrd-color-primary-active);
      }

      .nav-item:focus-visible {
        outline: 2px solid var(--avgrd-color-border-focus);
        outline-offset: 2px;
      }

      .nav-item:disabled {
        color: var(--avgrd-color-text-disabled);
        cursor: not-allowed;
      }

      .nav-item:disabled:hover {
        background-color: transparent;
      }
    `,
  ];

  /**
   * Whether this item is currently active/selected
   */
  @property({ type: Boolean, reflect: true })
  active = false;

  /**
   * Whether the item is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  /**
   * Optional href for navigation (makes it a link)
   */
  @property({ type: String })
  href = '';

  private handleClick(): void {
    if (this.disabled) return;
    this.emit('avgrd-select', { item: this });
  }

  protected override render() {
    const classes = [
      'nav-item',
      this.active ? 'nav-item--active' : '',
    ].filter(Boolean).join(' ');

    return html`
      <button
        class=${classes}
        part="button"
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
    'avgrd-navbar-item': AvgrdNavbarItem;
  }
}
