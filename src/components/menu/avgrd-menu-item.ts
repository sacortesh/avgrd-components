import { html, css, CSSResultGroup, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Menu item for use in context menus.
 *
 * @element avgrd-menu-item
 *
 * @slot - Item label
 * @slot icon - Optional icon slot
 * @slot shortcut - Keyboard shortcut hint
 *
 * @fires avgrd-select - Fired when item is clicked
 *
 * @csspart item - The menu item container
 *
 * @example
 * ```html
 * <avgrd-menu-item>Simple item</avgrd-menu-item>
 * <avgrd-menu-item shortcut="Ctrl+C">Copy</avgrd-menu-item>
 * <avgrd-menu-item disabled>Disabled item</avgrd-menu-item>
 * ```
 */
@customElement('avgrd-menu-item')
export class AvgrdMenuItem extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      .menu-item {
        display: flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        width: 100%;
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-md);
        font-family: inherit;
        font-size: var(--avgrd-font-size-sm);
        color: var(--avgrd-color-text-primary);
        background: none;
        border: none;
        text-align: left;
        cursor: pointer;
        outline: none;
        transition: background-color var(--avgrd-transition-fast);
      }

      .menu-item:hover:not(:disabled) {
        background-color: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
      }

      .menu-item:focus-visible {
        background-color: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
      }

      .menu-item:disabled {
        color: var(--avgrd-color-text-disabled);
        cursor: not-allowed;
      }

      .menu-item__icon {
        width: 16px;
        height: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .menu-item__label {
        flex: 1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .menu-item__shortcut {
        font-size: var(--avgrd-font-size-xs);
        color: var(--avgrd-color-text-secondary);
        margin-left: var(--avgrd-spacing-lg);
      }

      .menu-item:hover .menu-item__shortcut,
      .menu-item:focus-visible .menu-item__shortcut {
        color: inherit;
        opacity: 0.8;
      }

      /* Danger variant */
      :host([danger]) .menu-item {
        color: var(--avgrd-color-error);
      }

      :host([danger]) .menu-item:hover:not(:disabled),
      :host([danger]) .menu-item:focus-visible {
        background-color: var(--avgrd-color-error);
        color: var(--avgrd-color-text-on-primary);
      }
    `,
  ];

  /**
   * Keyboard shortcut hint displayed on the right
   */
  @property({ type: String })
  shortcut = '';

  /**
   * Whether the item is disabled
   */
  @property({ type: Boolean, reflect: true })
  override disabled = false;

  /**
   * Danger/destructive action styling
   */
  @property({ type: Boolean, reflect: true })
  danger = false;

  private handleClick(): void {
    if (this.disabled) return;

    this.emit('avgrd-select', { item: this });

    // Close parent menu
    const menu = this.closest('avgrd-context-menu') as any;
    menu?.close();
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.handleClick();
    }
  }

  protected override render() {
    return html`
      <button
        class="menu-item"
        part="item"
        role="menuitem"
        ?disabled=${this.disabled}
        tabindex=${this.disabled ? -1 : 0}
        @click=${this.handleClick}
        @keydown=${this.handleKeydown}
      >
        <span class="menu-item__icon">
          <slot name="icon"></slot>
        </span>
        <span class="menu-item__label">
          <slot></slot>
        </span>
        ${this.shortcut ? html`
          <span class="menu-item__shortcut">${this.shortcut}</span>
        ` : nothing}
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-menu-item': AvgrdMenuItem;
  }
}
