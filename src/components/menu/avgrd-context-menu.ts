import { html, css, CSSResultGroup } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

export interface MenuPosition {
  x: number;
  y: number;
}

/**
 * Context menu component with smart positioning.
 * Automatically adjusts position based on available viewport space.
 * Renders to document body to avoid positioning issues with transforms.
 *
 * @element avgrd-context-menu
 *
 * @slot - Menu items (use avgrd-menu-item, avgrd-menu-divider)
 *
 * @fires avgrd-menu-open - Fired when menu opens
 * @fires avgrd-menu-close - Fired when menu closes
 *
 * @example
 * ```html
 * <avgrd-context-menu id="myMenu">
 *   <avgrd-menu-item>Cut</avgrd-menu-item>
 *   <avgrd-menu-item>Copy</avgrd-menu-item>
 *   <avgrd-menu-item>Paste</avgrd-menu-item>
 *   <avgrd-menu-divider></avgrd-menu-divider>
 *   <avgrd-menu-item disabled>Delete</avgrd-menu-item>
 * </avgrd-context-menu>
 *
 * <script>
 *   element.addEventListener('contextmenu', (e) => {
 *     e.preventDefault();
 *     myMenu.openAtCursor(e);
 *   });
 * </script>
 * ```
 */
@customElement('avgrd-context-menu')
export class AvgrdContextMenu extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: none;
      }
    `,
  ];

  /**
   * Whether the menu is currently open
   */
  @property({ type: Boolean, reflect: true })
  open = false;

  @state()
  private posX = 0;

  @state()
  private posY = 0;

  private menuContainer: HTMLDivElement | null = null;
  private anchorElement: HTMLElement | null = null;
  private boundHandleOutsideClick = this.handleOutsideClick.bind(this);
  private boundHandleKeydown = this.handleKeydown.bind(this);
  private boundHandleScroll = this.handleScroll.bind(this);

  /**
   * Open menu at cursor position (for right-click context menus)
   */
  public openAtCursor(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.openAtPosition({ x: event.clientX, y: event.clientY });
  }

  /**
   * Open menu at specific coordinates
   */
  public openAtPosition(position: MenuPosition): void {
    this.anchorElement = null;
    this.showMenuAtPosition(position.x, position.y);
  }

  /**
   * Open menu anchored to an element
   * @param element - Element to anchor to
   * @param align - Alignment relative to element ('start' | 'end')
   */
  public openAtElement(element: HTMLElement, align: 'start' | 'end' = 'start'): void {
    this.anchorElement = element;
    const rect = element.getBoundingClientRect();

    const x = align === 'start' ? rect.left : rect.right;
    const y = rect.bottom + 2;

    this.showMenuAtPosition(x, y);
  }

  /**
   * Close the menu
   */
  public close(): void {
    if (!this.open) return;

    this.open = false;
    this.removeMenuFromBody();
    this.removeEventListeners();
    this.emit('avgrd-menu-close');
  }

  private showMenuAtPosition(targetX: number, targetY: number): void {
    // Close any existing menu first
    this.removeMenuFromBody();

    // Create container and append to body
    this.menuContainer = document.createElement('div');
    this.menuContainer.className = 'avgrd-context-menu-container';

    // Get computed styles for theming
    const computedStyle = getComputedStyle(this);

    // Apply styles to container
    Object.assign(this.menuContainer.style, {
      position: 'fixed',
      zIndex: '10000',
      top: '0',
      left: '0',
      // Copy CSS custom properties for theming
      '--avgrd-color-surface': computedStyle.getPropertyValue('--avgrd-color-surface') || '#FFFFFF',
      '--avgrd-color-border': computedStyle.getPropertyValue('--avgrd-color-border') || '#D1D1D1',
      '--avgrd-color-primary': computedStyle.getPropertyValue('--avgrd-color-primary') || '#0078D4',
      '--avgrd-color-text-primary': computedStyle.getPropertyValue('--avgrd-color-text-primary') || '#1A1A1A',
      '--avgrd-color-text-secondary': computedStyle.getPropertyValue('--avgrd-color-text-secondary') || '#6E6E6E',
      '--avgrd-color-text-disabled': computedStyle.getPropertyValue('--avgrd-color-text-disabled') || '#A6A6A6',
      '--avgrd-color-text-on-primary': computedStyle.getPropertyValue('--avgrd-color-text-on-primary') || '#FFFFFF',
      '--avgrd-color-error': computedStyle.getPropertyValue('--avgrd-color-error') || '#D13438',
      '--avgrd-spacing-xs': computedStyle.getPropertyValue('--avgrd-spacing-xs') || '0.25rem',
      '--avgrd-spacing-sm': computedStyle.getPropertyValue('--avgrd-spacing-sm') || '0.5rem',
      '--avgrd-spacing-md': computedStyle.getPropertyValue('--avgrd-spacing-md') || '0.75rem',
      '--avgrd-spacing-lg': computedStyle.getPropertyValue('--avgrd-spacing-lg') || '1rem',
      '--avgrd-radius-sm': computedStyle.getPropertyValue('--avgrd-radius-sm') || '2px',
      '--avgrd-shadow-md': computedStyle.getPropertyValue('--avgrd-shadow-md') || '0 2px 4px rgba(0,0,0,0.12)',
      '--avgrd-transition-fast': computedStyle.getPropertyValue('--avgrd-transition-fast') || '100ms ease-in-out',
      '--avgrd-font-family': computedStyle.getPropertyValue('--avgrd-font-family') || "'PT Sans', sans-serif",
      '--avgrd-font-size-sm': computedStyle.getPropertyValue('--avgrd-font-size-sm') || '0.8125rem',
      '--avgrd-font-size-xs': computedStyle.getPropertyValue('--avgrd-font-size-xs') || '0.75rem',
    });

    // Create menu element
    const menu = document.createElement('div');
    menu.className = 'avgrd-context-menu';
    Object.assign(menu.style, {
      position: 'absolute',
      minWidth: '160px',
      maxWidth: '280px',
      backgroundColor: 'var(--avgrd-color-surface)',
      border: '1px solid var(--avgrd-color-border)',
      borderRadius: 'var(--avgrd-radius-sm)',
      boxShadow: 'var(--avgrd-shadow-md)',
      padding: 'var(--avgrd-spacing-xs) 0',
      fontFamily: 'var(--avgrd-font-family)',
      outline: 'none',
    });
    menu.setAttribute('role', 'menu');

    // Clone menu items into the menu
    const items = this.querySelectorAll('avgrd-menu-item, avgrd-menu-divider');
    items.forEach((item) => {
      const clone = item.cloneNode(true) as HTMLElement;
      menu.appendChild(clone);
    });

    this.menuContainer.appendChild(menu);
    document.body.appendChild(this.menuContainer);

    // Position initially off-screen, then adjust after measuring
    menu.style.left = '-9999px';
    menu.style.top = '-9999px';

    // Use double-RAF to ensure web components have rendered
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!this.menuContainer) return;

        const menuRect = menu.getBoundingClientRect();
        const menuWidth = menuRect.width;
        const menuHeight = menuRect.height;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        let x = targetX;
        let y = targetY;

        // Check if menu would overflow right edge
        const overflowsRight = (x + menuWidth) > (viewportWidth - 8);
        // Check if menu would overflow bottom edge
        const overflowsBottom = (y + menuHeight) > (viewportHeight - 8);

        // Flip horizontally if overflows right
        if (overflowsRight) {
          x = targetX - menuWidth;
        }

        // Flip vertically if overflows bottom
        if (overflowsBottom) {
          y = targetY - menuHeight;
        }

        // Final clamp to ensure within viewport
        x = Math.max(8, x);
        y = Math.max(8, y);

        // If still overflowing after flip, clamp to edge
        if (x + menuWidth > viewportWidth - 8) {
          x = viewportWidth - menuWidth - 8;
        }
        if (y + menuHeight > viewportHeight - 8) {
          y = viewportHeight - menuHeight - 8;
        }

        menu.style.left = `${x}px`;
        menu.style.top = `${y}px`;

        // Focus first item
        const firstItem = menu.querySelector('avgrd-menu-item:not([disabled])') as HTMLElement;
        firstItem?.focus();
      });
    });

    this.open = true;
    this.addEventListeners();
    this.emit('avgrd-menu-open');
  }

  private removeMenuFromBody(): void {
    if (this.menuContainer && this.menuContainer.parentNode) {
      this.menuContainer.parentNode.removeChild(this.menuContainer);
    }
    this.menuContainer = null;
  }

  private addEventListeners(): void {
    setTimeout(() => {
      document.addEventListener('click', this.boundHandleOutsideClick, true);
      document.addEventListener('contextmenu', this.boundHandleOutsideClick, true);
    }, 10);
    document.addEventListener('keydown', this.boundHandleKeydown);
    window.addEventListener('scroll', this.boundHandleScroll, true);
    window.addEventListener('resize', this.boundHandleScroll);
  }

  private removeEventListeners(): void {
    document.removeEventListener('click', this.boundHandleOutsideClick, true);
    document.removeEventListener('contextmenu', this.boundHandleOutsideClick, true);
    document.removeEventListener('keydown', this.boundHandleKeydown);
    window.removeEventListener('scroll', this.boundHandleScroll, true);
    window.removeEventListener('resize', this.boundHandleScroll);
  }

  private handleOutsideClick(event: MouseEvent): void {
    if (!this.menuContainer) return;

    const target = event.target as Node;
    if (!this.menuContainer.contains(target)) {
      this.close();
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (!this.menuContainer) return;

    switch (event.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.focusNextItem(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusNextItem(-1);
        break;
    }
  }

  private handleScroll(): void {
    this.close();
  }

  private focusNextItem(direction: 1 | -1): void {
    if (!this.menuContainer) return;

    const items = Array.from(
      this.menuContainer.querySelectorAll('avgrd-menu-item:not([disabled])')
    ) as HTMLElement[];

    if (items.length === 0) return;

    const currentIndex = items.findIndex(
      (item) => item === document.activeElement || item.contains(document.activeElement)
    );

    let nextIndex = currentIndex + direction;
    if (nextIndex < 0) nextIndex = items.length - 1;
    if (nextIndex >= items.length) nextIndex = 0;

    items[nextIndex]?.focus();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeMenuFromBody();
    this.removeEventListeners();
  }

  protected override render() {
    // The actual menu is rendered to body, this is just a placeholder
    return html`<slot style="display: none;"></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-context-menu': AvgrdContextMenu;
  }
}
