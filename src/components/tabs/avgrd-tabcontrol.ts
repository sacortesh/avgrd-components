import { html, css, CSSResultGroup, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * TabControl component inspired by WinForms TabControl.
 * Container for tabbed navigation with closeable tabs and Sublime-style theming.
 *
 * @element avgrd-tabcontrol
 *
 * @slot - Default slot for avgrd-tab elements
 *
 * @csspart tabbar - The tab bar container
 * @csspart tabs - The tabs container
 * @csspart add-button - The add new tab button
 * @csspart panels - The panels container
 *
 * @fires avgrd-tab-change - Fired when active tab changes. Detail: { tabId: string, index: number }
 * @fires avgrd-tab-close - Fired when a tab is closed. Detail: { tabId: string, index: number }
 * @fires avgrd-tab-add - Fired when add button is clicked
 *
 * @example
 * ```html
 * <avgrd-tabcontrol>
 *   <avgrd-tab label="File 1" active>
 *     <avgrd-tabpanel>Content 1</avgrd-tabpanel>
 *   </avgrd-tab>
 *   <avgrd-tab label="File 2" closeable>
 *     <avgrd-tabpanel>Content 2</avgrd-tabpanel>
 *   </avgrd-tab>
 * </avgrd-tabcontrol>
 * ```
 */
@customElement('avgrd-tabcontrol')
export class AvgrdTabcontrol extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }

      .tabcontrol {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }

      /* Tab bar */
      .tabbar {
        display: flex;
        align-items: flex-end;
        background: var(--avgrd-tabcontrol-bar-bg, var(--avgrd-color-surface));
        border-bottom: 1px solid var(--avgrd-color-border);
        min-height: 35px;
        overflow-x: auto;
        overflow-y: hidden;
        scrollbar-width: thin;
      }

      .tabbar::-webkit-scrollbar {
        height: 4px;
      }

      .tabbar::-webkit-scrollbar-thumb {
        background: var(--avgrd-color-border);
        border-radius: 2px;
      }

      .tabs {
        display: flex;
        align-items: flex-end;
        gap: 1px;
        padding: 0 var(--avgrd-spacing-xs);
        flex: 1;
        min-width: 0;
      }

      .add-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        margin: 3px var(--avgrd-spacing-xs);
        background: transparent;
        border: none;
        color: var(--avgrd-color-text-secondary);
        cursor: pointer;
        border-radius: var(--avgrd-border-radius-sm);
        font-size: 18px;
        flex-shrink: 0;
        transition: background var(--avgrd-transition-fast), color var(--avgrd-transition-fast);
      }

      .add-button:hover {
        background: var(--avgrd-color-background);
        color: var(--avgrd-color-text-primary);
      }

      /* Panels container */
      .panels {
        flex: 1;
        overflow: hidden;
        background: var(--avgrd-tabcontrol-panel-bg, var(--avgrd-color-background));
      }

      ::slotted(avgrd-tab:not([active])) {
        display: none;
      }

      /* Dark/Sublime variant */
      :host([variant='dark']) .tabbar {
        --avgrd-tabcontrol-bar-bg: #3c3f41;
        background: var(--avgrd-tabcontrol-bar-bg);
        border-bottom-color: #323232;
      }

      :host([variant='dark']) .add-button {
        color: #a9b7c6;
      }

      :host([variant='dark']) .add-button:hover {
        background: #4e5254;
        color: #ffffff;
      }

      :host([variant='dark']) .panels {
        --avgrd-tabcontrol-panel-bg: #2b2b2b;
        background: var(--avgrd-tabcontrol-panel-bg);
      }

      /* Position bottom */
      :host([position='bottom']) .tabcontrol {
        flex-direction: column-reverse;
      }

      :host([position='bottom']) .tabbar {
        border-bottom: none;
        border-top: 1px solid var(--avgrd-color-border);
        align-items: flex-start;
      }

      :host([position='bottom'][variant='dark']) .tabbar {
        border-top-color: #323232;
      }

      /* Hide add button */
      :host(:not([show-add-button])) .add-button {
        display: none;
      }
    `,
  ];

  /**
   * Visual variant
   */
  @property({ type: String, reflect: true })
  variant: 'default' | 'dark' = 'default';

  /**
   * Tab bar position
   */
  @property({ type: String, reflect: true })
  position: 'top' | 'bottom' = 'top';

  /**
   * Show add tab button
   */
  @property({ type: Boolean, reflect: true, attribute: 'show-add-button' })
  showAddButton = false;

  /**
   * Currently active tab index
   */
  @state()
  private activeIndex = 0;

  private tabs: Element[] = [];

  protected override firstUpdated(_changedProperties: PropertyValues): void {
    super.firstUpdated(_changedProperties);
    this.updateTabs();
  }

  private handleSlotChange(): void {
    this.updateTabs();
  }

  private updateTabs(): void {
    const slot = this.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement;
    if (!slot) return;

    this.tabs = slot.assignedElements().filter((el) => el.tagName === 'AVGRD-TAB');

    // Find active tab or activate first
    const activeTab = this.tabs.find((tab) => tab.hasAttribute('active'));
    if (!activeTab && this.tabs.length > 0) {
      this.activateTab(0);
    }
  }

  private activateTab(index: number): void {
    if (index < 0 || index >= this.tabs.length) return;

    this.tabs.forEach((tab, i) => {
      if (i === index) {
        tab.setAttribute('active', '');
      } else {
        tab.removeAttribute('active');
      }
    });

    this.activeIndex = index;
    const tab = this.tabs[index];
    const tabId = tab.getAttribute('tab-id') || `tab-${index}`;

    this.emit('avgrd-tab-change', { tabId, index });
  }

  private handleTabClick(e: Event): void {
    const target = e.target as HTMLElement;
    const tab = target.closest('avgrd-tab');
    if (!tab) return;

    const index = this.tabs.indexOf(tab);
    if (index !== -1) {
      this.activateTab(index);
    }
  }

  private handleTabClose(e: CustomEvent): void {
    const { tabId, index } = e.detail;
    this.emit('avgrd-tab-close', { tabId, index });

    // If closing active tab, activate adjacent
    if (index === this.activeIndex) {
      const newIndex = Math.min(index, this.tabs.length - 2);
      if (newIndex >= 0) {
        setTimeout(() => this.activateTab(newIndex), 0);
      }
    }
  }

  private handleAddClick(): void {
    this.emit('avgrd-tab-add');
  }

  protected override render() {
    return html`
      <div class="tabcontrol">
        <div class="tabbar" part="tabbar">
          <div
            class="tabs"
            part="tabs"
            @click=${this.handleTabClick}
            @avgrd-tab-close=${this.handleTabClose}
          >
            <slot @slotchange=${this.handleSlotChange}></slot>
          </div>
          <button
            class="add-button"
            part="add-button"
            title="New Tab"
            @click=${this.handleAddClick}
          >
            +
          </button>
        </div>
        <div class="panels" part="panels">
          <slot name="panel"></slot>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-tabcontrol': AvgrdTabcontrol;
  }
}
