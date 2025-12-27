import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';
import { themes, generateThemeCSS, darkModeCSS } from '../../styles/themes';

/**
 * Theme provider component that wraps content and applies theme tokens.
 *
 * @element avgrd-theme-provider
 *
 * @slot - Content to be themed
 *
 * @example
 * ```html
 * <avgrd-theme-provider theme="green">
 *   <avgrd-button variant="primary">Green Button</avgrd-button>
 * </avgrd-theme-provider>
 *
 * <avgrd-theme-provider theme="purple" dark-mode>
 *   <avgrd-groupbox label="Purple Dark Mode">...</avgrd-groupbox>
 * </avgrd-theme-provider>
 * ```
 */
@customElement('avgrd-theme-provider')
export class AvgrdThemeProvider extends AvgrdElement {
  static override styles: CSSResultGroup = [
    css`
      :host {
        display: block;
      }

      .theme-container {
        display: block;
      }
    `,
  ];

  /**
   * Theme name to apply
   */
  @property({ type: String, reflect: true })
  theme: 'default' | 'green' | 'red' | 'purple' | 'orange' | 'teal' = 'default';

  /**
   * Enable dark mode
   */
  @property({ type: Boolean, reflect: true, attribute: 'dark-mode' })
  darkMode = false;

  private getThemeStyles(): string {
    const themeConfig = themes[this.theme] || themes.default;
    let styles = generateThemeCSS(themeConfig);

    if (this.darkMode) {
      styles += darkModeCSS;
      // Adjust background for container
      styles += 'background-color: var(--avgrd-color-background);';
      styles += 'color: var(--avgrd-color-text-primary);';
      styles += 'padding: 1rem;';
      styles += 'border-radius: 4px;';
    }

    return styles;
  }

  protected override render() {
    return html`
      <div class="theme-container" style=${this.getThemeStyles()}>
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-theme-provider': AvgrdThemeProvider;
  }
}
