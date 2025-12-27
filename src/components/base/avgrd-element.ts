import { LitElement, CSSResultGroup, PropertyValues } from 'lit';
import { tokenStyles } from '../../styles/tokens';
import { baseStyles } from '../../styles/base';

/**
 * Base class for all AVGRD components.
 * Provides common functionality, design tokens, and base styles.
 *
 * Inspired by WinForms Control class - serves as the foundation
 * for all visual components in the system.
 */
export class AvgrdElement extends LitElement {
  /**
   * Base styles applied to all AVGRD components.
   * Subclasses should spread these and add their own:
   *
   * static styles = [AvgrdElement.styles, css`...`];
   */
  static styles: CSSResultGroup = [tokenStyles, baseStyles];

  /**
   * Whether the component is disabled.
   * Follows the WinForms Enabled pattern (inverted).
   */
  disabled = false;

  /**
   * Component name for debugging and identification.
   * Similar to WinForms Name property.
   */
  name = '';

  /**
   * Dispatches a custom event with the AVGRD prefix.
   * Makes it easy to identify component events.
   */
  protected emit<T = unknown>(
    eventName: string,
    detail?: T,
    options?: { bubbles?: boolean; composed?: boolean; cancelable?: boolean }
  ): CustomEvent<T> {
    const event = new CustomEvent<T>(eventName, {
      bubbles: options?.bubbles ?? true,
      composed: options?.composed ?? true,
      cancelable: options?.cancelable ?? false,
      detail,
    });
    this.dispatchEvent(event);
    return event;
  }

  /**
   * Lifecycle hook called when component is first updated.
   * Override to perform initialization logic.
   */
  protected firstUpdated(_changedProperties: PropertyValues): void {
    super.firstUpdated(_changedProperties);
  }

  /**
   * Focuses the component if it's focusable.
   * Similar to WinForms Focus() method.
   */
  public override focus(options?: FocusOptions): void {
    super.focus(options);
  }

  /**
   * Programmatically simulates a click on the component.
   * Similar to WinForms PerformClick() method.
   */
  public performClick(): void {
    this.click();
  }
}
