import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Navbar component - a composition for application navigation.
 * Not in original WinForms spec, but styled to match the flat aesthetic.
 *
 * @element avgrd-navbar
 *
 * @slot - Default slot for navigation items (use avgrd-navbar-item)
 * @slot status - Right side status elements
 * @slot profile - Profile section (far right)
 *
 * @csspart container - The navbar container
 * @csspart nav - Navigation items area
 * @csspart status - Status area
 * @csspart profile - Profile area
 *
 * @example
 * ```html
 * <avgrd-navbar title="My App">
 *   <avgrd-navbar-item active>Dashboard</avgrd-navbar-item>
 *   <avgrd-navbar-item>Settings</avgrd-navbar-item>
 *   <span slot="status">Connected</span>
 *   <avgrd-navbar-profile slot="profile" name="John"></avgrd-navbar-profile>
 * </avgrd-navbar>
 * ```
 */
@customElement('avgrd-navbar')
export class AvgrdNavbar extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      .navbar {
        display: flex;
        align-items: center;
        height: 40px;
        background-color: var(--avgrd-color-surface);
        border-bottom: 1px solid var(--avgrd-color-border);
        padding: 0 var(--avgrd-spacing-sm);
        gap: var(--avgrd-spacing-xs);
      }

      .navbar__title {
        font-size: var(--avgrd-font-size-md);
        font-weight: 600;
        color: var(--avgrd-color-text-primary);
        padding: 0 var(--avgrd-spacing-sm);
        white-space: nowrap;
      }

      .navbar__divider {
        width: 1px;
        height: 20px;
        background-color: var(--avgrd-color-border);
        margin: 0 var(--avgrd-spacing-xs);
      }

      .navbar__nav {
        display: flex;
        align-items: center;
        gap: var(--avgrd-spacing-xs);
        flex: 1;
      }

      .navbar__spacer {
        flex: 1;
      }

      .navbar__status {
        display: flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        padding: 0 var(--avgrd-spacing-sm);
        font-size: var(--avgrd-font-size-sm);
        color: var(--avgrd-color-text-secondary);
      }

      .navbar__profile {
        display: flex;
        align-items: center;
        border-left: 1px solid var(--avgrd-color-border);
        padding-left: var(--avgrd-spacing-sm);
        margin-left: var(--avgrd-spacing-xs);
      }
    `,
  ];

  /**
   * Application title shown at the start of the navbar
   */
  @property({ type: String })
  title = '';

  protected override render() {
    return html`
      <nav class="navbar" part="container">
        ${this.title ? html`
          <span class="navbar__title">${this.title}</span>
          <span class="navbar__divider"></span>
        ` : ''}
        <div class="navbar__nav" part="nav">
          <slot></slot>
        </div>
        <div class="navbar__status" part="status">
          <slot name="status"></slot>
        </div>
        <div class="navbar__profile" part="profile">
          <slot name="profile"></slot>
        </div>
      </nav>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-navbar': AvgrdNavbar;
  }
}
