import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';
import type { DockPosition } from '../../layouts';

/**
 * Panel component inspired by WinForms Panel control.
 * A container for grouping and organizing other controls.
 *
 * @element avgrd-panel
 *
 * @slot - Default slot for child elements
 *
 * @csspart container - The panel container element
 *
 * @example
 * ```html
 * <avgrd-panel>
 *   <avgrd-button>Button 1</avgrd-button>
 *   <avgrd-textbox></avgrd-textbox>
 * </avgrd-panel>
 *
 * <avgrd-panel border="single" padding="md">
 *   Content with border and padding
 * </avgrd-panel>
 * ```
 */
@customElement('avgrd-panel')
export class AvgrdPanel extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
        box-sizing: border-box;
      }

      .panel {
        display: block;
        box-sizing: border-box;
        background-color: var(--avgrd-panel-bg, transparent);
        height: 100%;
      }

      /* Border styles */
      .panel--border-none {
        border: none;
      }

      .panel--border-single {
        border: 1px solid var(--avgrd-color-border);
      }

      .panel--border-raised {
        border: 1px solid;
        border-color: #fff #808080 #808080 #fff;
      }

      .panel--border-sunken {
        border: 1px solid;
        border-color: #808080 #fff #fff #808080;
      }

      .panel--border-etched {
        border: 2px groove var(--avgrd-color-border);
      }

      /* Padding sizes */
      .panel--padding-none {
        padding: 0;
      }

      .panel--padding-xs {
        padding: var(--avgrd-spacing-xs);
      }

      .panel--padding-sm {
        padding: var(--avgrd-spacing-sm);
      }

      .panel--padding-md {
        padding: var(--avgrd-spacing-md);
      }

      .panel--padding-lg {
        padding: var(--avgrd-spacing-lg);
      }

      .panel--padding-xl {
        padding: var(--avgrd-spacing-xl);
      }

      /* Background variants */
      .panel--bg-transparent {
        background-color: transparent;
      }

      .panel--bg-surface {
        background-color: var(--avgrd-color-surface);
      }

      .panel--bg-background {
        background-color: var(--avgrd-color-background);
      }

      /* Dock styles */
      :host([dock='fill']) {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
      }

      :host([dock='top']) {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
      }

      :host([dock='bottom']) {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
      }

      :host([dock='left']) {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
      }

      :host([dock='right']) {
        position: absolute;
        top: 0;
        bottom: 0;
        right: 0;
      }

      /* Layout helpers */
      .panel--layout-flow {
        display: flex;
        flex-wrap: wrap;
        gap: var(--avgrd-spacing-sm);
      }

      .panel--layout-stack-v {
        display: flex;
        flex-direction: column;
        gap: var(--avgrd-spacing-sm);
      }

      .panel--layout-stack-h {
        display: flex;
        flex-direction: row;
        gap: var(--avgrd-spacing-sm);
      }
    `,
  ];

  /**
   * Border style for the panel
   */
  @property({ type: String, reflect: true })
  border: 'none' | 'single' | 'raised' | 'sunken' | 'etched' = 'none';

  /**
   * Padding size inside the panel
   */
  @property({ type: String, reflect: true })
  padding: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'none';

  /**
   * Background color variant
   */
  @property({ type: String, reflect: true })
  background: 'transparent' | 'surface' | 'background' = 'transparent';

  /**
   * Dock position (requires parent with position: relative)
   */
  @property({ type: String, reflect: true })
  dock: DockPosition = 'none';

  /**
   * Layout mode for children
   */
  @property({ type: String, reflect: true })
  layout: 'default' | 'flow' | 'stack-v' | 'stack-h' = 'default';

  protected override render() {
    const classes = [
      'panel',
      `panel--border-${this.border}`,
      `panel--padding-${this.padding}`,
      `panel--bg-${this.background}`,
      this.layout !== 'default' ? `panel--layout-${this.layout}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div class=${classes} part="container">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-panel': AvgrdPanel;
  }
}
