import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * TabPanel component for tab content.
 * Used within AvgrdTab to contain the panel content.
 *
 * @element avgrd-tabpanel
 *
 * @slot - Default slot for panel content
 *
 * @csspart panel - The panel container
 *
 * @example
 * ```html
 * <avgrd-tab label="Settings">
 *   <avgrd-tabpanel padding="md">
 *     <h2>Settings</h2>
 *     <p>Panel content goes here...</p>
 *   </avgrd-tabpanel>
 * </avgrd-tab>
 * ```
 */
@customElement('avgrd-tabpanel')
export class AvgrdTabpanel extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
        height: 100%;
        overflow: auto;
      }

      .panel {
        height: 100%;
        box-sizing: border-box;
      }

      /* Padding variants */
      :host([padding='none']) .panel {
        padding: 0;
      }

      :host([padding='xs']) .panel {
        padding: var(--avgrd-spacing-xs);
      }

      :host([padding='sm']) .panel {
        padding: var(--avgrd-spacing-sm);
      }

      :host([padding='md']) .panel {
        padding: var(--avgrd-spacing-md);
      }

      :host([padding='lg']) .panel {
        padding: var(--avgrd-spacing-lg);
      }

      :host([padding='xl']) .panel {
        padding: var(--avgrd-spacing-xl);
      }

      /* Inherit colors from parent */
      :host-context(avgrd-tabcontrol[variant='dark']) .panel {
        color: #a9b7c6;
      }
    `,
  ];

  /**
   * Panel padding size
   */
  @property({ type: String, reflect: true })
  padding: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'none';

  protected override render() {
    return html`
      <div class="panel" part="panel">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-tabpanel': AvgrdTabpanel;
  }
}
