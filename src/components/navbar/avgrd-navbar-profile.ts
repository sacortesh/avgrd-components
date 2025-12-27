import { html, css, CSSResultGroup, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

/**
 * Navbar profile - displays user info in the navbar.
 *
 * @element avgrd-navbar-profile
 *
 * @fires avgrd-profile-click - Fired when the profile is clicked
 *
 * @csspart container - The profile container
 * @csspart avatar - The avatar element
 * @csspart name - The name text
 *
 * @example
 * ```html
 * <avgrd-navbar-profile name="John Doe"></avgrd-navbar-profile>
 * <avgrd-navbar-profile name="Jane" avatar="https://..."></avgrd-navbar-profile>
 * ```
 */
@customElement('avgrd-navbar-profile')
export class AvgrdNavbarProfile extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: inline-block;
      }

      .profile {
        display: inline-flex;
        align-items: center;
        gap: var(--avgrd-spacing-sm);
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-sm);
        border-radius: var(--avgrd-radius-sm);
        cursor: pointer;
        transition: background-color var(--avgrd-transition-fast);
      }

      .profile:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }

      .profile:active {
        background-color: rgba(0, 0, 0, 0.1);
      }

      .profile__avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background-color: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--avgrd-font-size-xs);
        font-weight: 600;
        overflow: hidden;
      }

      .profile__avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .profile__name {
        font-size: var(--avgrd-font-size-sm);
        color: var(--avgrd-color-text-primary);
        white-space: nowrap;
      }

      .profile__caret {
        font-size: 10px;
        color: var(--avgrd-color-text-secondary);
      }
    `,
  ];

  /**
   * User display name
   */
  @property({ type: String })
  name = '';

  /**
   * Avatar image URL (optional)
   */
  @property({ type: String })
  avatar = '';

  /**
   * Show dropdown caret
   */
  @property({ type: Boolean })
  caret = false;

  private getInitials(): string {
    if (!this.name) return '?';
    const parts = this.name.trim().split(/\s+/);
    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  private handleClick(): void {
    this.emit('avgrd-profile-click');
  }

  protected override render() {
    const avatarContent = this.avatar
      ? html`<img src=${this.avatar} alt=${this.name} />`
      : this.getInitials();

    return html`
      <div class="profile" part="container" @click=${this.handleClick}>
        <div class="profile__avatar" part="avatar">
          ${avatarContent}
        </div>
        ${this.name ? html`
          <span class="profile__name" part="name">${this.name}</span>
        ` : nothing}
        ${this.caret ? html`
          <span class="profile__caret">▼</span>
        ` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-navbar-profile': AvgrdNavbarProfile;
  }
}
