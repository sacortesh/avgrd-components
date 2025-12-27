import { css } from 'lit';

/**
 * Base styles applied to all AVGRD components.
 * Provides consistent typography, box-sizing, and resets.
 */
export const baseStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--avgrd-font-family);
    font-size: var(--avgrd-font-size-md);
    color: var(--avgrd-color-text-primary);
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  :host([hidden]) {
    display: none !important;
  }

  :host([disabled]) {
    pointer-events: none;
    opacity: 0.6;
  }
`;

/**
 * Focus styles for accessibility - WinForms uses a distinct focus ring
 */
export const focusStyles = css`
  :host(:focus-visible) {
    outline: 2px solid var(--avgrd-color-border-focus);
    outline-offset: 2px;
  }

  .focus-ring:focus-visible {
    outline: 2px solid var(--avgrd-color-border-focus);
    outline-offset: 2px;
  }
`;

/**
 * Interactive element styles (buttons, inputs, etc.)
 */
export const interactiveStyles = css`
  .interactive {
    cursor: pointer;
    user-select: none;
    transition: background-color var(--avgrd-transition-fast),
      border-color var(--avgrd-transition-fast),
      box-shadow var(--avgrd-transition-fast);
  }

  .interactive:disabled,
  .interactive[disabled] {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;
