import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Tab component for use within AvgrdTabcontrol.
 * Represents a single tab header with optional close button and modified indicator.
 *
 * @element avgrd-tab
 *
 * @slot - Default slot for tab panel content
 * @slot icon - Slot for tab icon
 *
 * @csspart tab - The tab button element
 * @csspart icon - The icon container
 * @csspart label - The label text
 * @csspart modified - The modified indicator
 * @csspart close - The close button
 *
 * @fires avgrd-tab-close - Fired when close button is clicked. Detail: { tabId: string }
 *
 * @example
 * ```html
 * <avgrd-tab label="document.txt" closeable modified>
 *   <avgrd-tabpanel>File content here...</avgrd-tabpanel>
 * </avgrd-tab>
 * ```
 */
@customElement('avgrd-tab')
export class AvgrdTab extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: contents;
      }

      .tab {
        display: flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        padding: var(--avgrd-spacing-sm) var(--avgrd-spacing-md);
        background: var(--avgrd-tab-bg, transparent);
        color: var(--avgrd-tab-color, var(--avgrd-color-text-secondary));
        font-family: var(--avgrd-font-family);
        font-size: var(--avgrd-font-size-sm);
        border: none;
        border-top: 2px solid transparent;
        cursor: pointer;
        transition: background var(--avgrd-transition-fast), color var(--avgrd-transition-fast);
        max-width: 200px;
        min-width: 80px;
        margin-top: 3px;
        user-select: none;
      }

      .tab:hover {
        background: var(--avgrd-tab-hover-bg, var(--avgrd-color-background));
        color: var(--avgrd-tab-hover-color, var(--avgrd-color-text-primary));
      }

      :host([active]) .tab {
        background: var(--avgrd-tab-active-bg, var(--avgrd-color-background));
        color: var(--avgrd-tab-active-color, var(--avgrd-color-text-primary));
        border-top-color: var(--avgrd-color-primary);
      }

      .tab__icon {
        display: flex;
        align-items: center;
        font-size: 14px;
        flex-shrink: 0;
      }

      .tab__icon:empty {
        display: none;
      }

      .tab__label {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: left;
      }

      .tab__modified {
        width: 8px;
        height: 8px;
        background: var(--avgrd-tab-modified-color, var(--avgrd-color-info));
        border-radius: 50%;
        flex-shrink: 0;
        display: none;
      }

      :host([modified]) .tab__modified {
        display: block;
      }

      .tab__close {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        background: transparent;
        border: none;
        color: inherit;
        cursor: pointer;
        border-radius: 2px;
        font-size: 14px;
        line-height: 1;
        opacity: 0;
        transition: opacity var(--avgrd-transition-fast), background var(--avgrd-transition-fast);
        flex-shrink: 0;
        padding: 0;
      }

      .tab:hover .tab__close,
      :host([active]) .tab__close {
        opacity: 1;
      }

      .tab__close:hover {
        background: rgba(0, 0, 0, 0.1);
      }

      :host(:not([closeable])) .tab__close {
        display: none;
      }

      /* Dark variant (inherited from parent) */
      :host-context(avgrd-tabcontrol[variant='dark']) .tab {
        --avgrd-tab-bg: #3c3f41;
        --avgrd-tab-color: #a9b7c6;
        --avgrd-tab-hover-bg: #4e5254;
        --avgrd-tab-hover-color: #ffffff;
        --avgrd-tab-active-bg: #2b2b2b;
        --avgrd-tab-active-color: #ffffff;
        --avgrd-tab-modified-color: #6897bb;
      }

      :host-context(avgrd-tabcontrol[variant='dark']) .tab__close:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      /* Disabled state */
      :host([disabled]) .tab {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
    `,
  ];

  /**
   * Tab label text
   */
  @property({ type: String })
  label = '';

  /**
   * Unique tab identifier
   */
  @property({ type: String, attribute: 'tab-id' })
  tabId = '';

  /**
   * Whether this tab is active
   */
  @property({ type: Boolean, reflect: true })
  active = false;

  /**
   * Whether the tab can be closed
   */
  @property({ type: Boolean, reflect: true })
  closeable = false;

  /**
   * Whether the tab has unsaved changes
   */
  @property({ type: Boolean, reflect: true })
  modified = false;

  private handleClose(e: Event): void {
    e.stopPropagation();
    const index = this.getIndex();
    this.emit('avgrd-tab-close', { tabId: this.tabId || `tab-${index}`, index });
  }

  private getIndex(): number {
    if (!this.parentElement) return -1;
    const tabs = Array.from(this.parentElement.querySelectorAll('avgrd-tab'));
    return tabs.indexOf(this);
  }

  protected override render() {
    return html`
      <button class="tab" part="tab" ?disabled=${this.disabled}>
        <span class="tab__icon" part="icon">
          <slot name="icon"></slot>
        </span>
        <span class="tab__label" part="label">${this.label}</span>
        <span class="tab__modified" part="modified"></span>
        <button
          class="tab__close"
          part="close"
          title="Close"
          @click=${this.handleClose}
        >
          ×
        </button>
      </button>
      <slot style="display: none;"></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-tab': AvgrdTab;
  }
}
