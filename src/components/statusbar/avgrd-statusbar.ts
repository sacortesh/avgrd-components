import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * StatusBar component inspired by WinForms StatusBar/StatusStrip control.
 * Displays application status information at the bottom of a window.
 *
 * @element avgrd-statusbar
 *
 * @slot - Default slot for left-aligned status items
 * @slot right - Slot for right-aligned status items
 *
 * @csspart container - The main status bar container
 * @csspart left - Left section container
 * @csspart right - Right section container
 *
 * @example
 * ```html
 * <avgrd-statusbar>
 *   <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
 *   <avgrd-statusbar-item slot="right">Ln 1, Col 1</avgrd-statusbar-item>
 *   <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
 * </avgrd-statusbar>
 * ```
 */
@customElement('avgrd-statusbar')
export class AvgrdStatusbar extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
        width: 100%;
      }

      .statusbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 22px;
        padding: 0 var(--avgrd-spacing-sm);
        background: var(--avgrd-color-surface);
        border-top: 1px solid var(--avgrd-color-border);
        font-family: var(--avgrd-font-family);
        font-size: var(--avgrd-font-size-xs);
        color: var(--avgrd-color-text-primary);
        user-select: none;
      }

      /* Variants */
      :host([variant='primary']) .statusbar {
        background: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
        border-top-color: var(--avgrd-color-primary-active);
      }

      :host([variant='dark']) .statusbar {
        background: #3c3f41;
        color: #a9b7c6;
        border-top-color: #323232;
      }

      .statusbar__left,
      .statusbar__right {
        display: flex;
        align-items: center;
        gap: var(--avgrd-spacing-md);
      }

      .statusbar__left {
        flex: 1;
        min-width: 0;
      }

      .statusbar__right {
        flex-shrink: 0;
      }

      /* Size variants */
      :host([size='sm']) .statusbar {
        min-height: 20px;
        font-size: 11px;
      }

      :host([size='lg']) .statusbar {
        min-height: 26px;
        font-size: var(--avgrd-font-size-sm);
      }

      /* Resize grip */
      .statusbar--resizable::after {
        content: '';
        width: 12px;
        height: 12px;
        margin-left: var(--avgrd-spacing-sm);
        background-image: linear-gradient(
          135deg,
          transparent 50%,
          var(--avgrd-color-border) 50%,
          var(--avgrd-color-border) 60%,
          transparent 60%,
          transparent 70%,
          var(--avgrd-color-border) 70%,
          var(--avgrd-color-border) 80%,
          transparent 80%
        );
        background-size: 4px 4px;
        opacity: 0.6;
        cursor: se-resize;
      }
    `,
  ];

  /**
   * Visual style variant
   */
  @property({ type: String, reflect: true })
  variant: 'default' | 'primary' | 'dark' = 'default';

  /**
   * Size of the status bar
   */
  @property({ type: String, reflect: true })
  size: 'sm' | 'md' | 'lg' = 'md';

  /**
   * Show resize grip on the right
   */
  @property({ type: Boolean, reflect: true })
  resizable = false;

  protected override render() {
    const classes = ['statusbar', this.resizable ? 'statusbar--resizable' : '']
      .filter(Boolean)
      .join(' ');

    return html`
      <div class=${classes} part="container">
        <div class="statusbar__left" part="left">
          <slot></slot>
        </div>
        <div class="statusbar__right" part="right">
          <slot name="right"></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-statusbar': AvgrdStatusbar;
  }
}
