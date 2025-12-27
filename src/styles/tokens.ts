import { css } from 'lit';

/**
 * Design tokens inspired by WinForms flat design style.
 * These define the visual foundation of the component system.
 */

// Color palette - Modern flat WinForms inspired
export const colors = {
  // Primary colors
  primary: '#0078D4',
  primaryHover: '#106EBE',
  primaryActive: '#005A9E',

  // Neutral colors
  background: '#F3F3F3',
  surface: '#FFFFFF',
  border: '#D1D1D1',
  borderFocus: '#0078D4',

  // Text colors
  textPrimary: '#1A1A1A',
  textSecondary: '#6E6E6E',
  textDisabled: '#A6A6A6',
  textOnPrimary: '#FFFFFF',

  // State colors
  success: '#107C10',
  warning: '#FF8C00',
  error: '#D13438',
  info: '#0078D4',

  // Disabled state
  disabled: '#F3F3F3',
  disabledBorder: '#E1E1E1',
};

// Spacing scale (in pixels, converted to rem)
export const spacing = {
  none: '0',
  xs: '0.25rem', // 4px
  sm: '0.5rem', // 8px
  md: '0.75rem', // 12px
  lg: '1rem', // 16px
  xl: '1.5rem', // 24px
  xxl: '2rem', // 32px
};

// Typography
export const typography = {
  fontFamily: "'PT Sans', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  fontSize: {
    xs: '0.75rem', // 12px
    sm: '0.8125rem', // 13px
    md: '0.875rem', // 14px
    lg: '1rem', // 16px
    xl: '1.25rem', // 20px
  },
  fontWeight: {
    regular: '400',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
};

// Border radius - Flat design uses minimal rounding
export const borderRadius = {
  none: '0',
  sm: '2px',
  md: '4px',
  lg: '6px',
};

// Shadows - Subtle for flat design
export const shadows = {
  none: 'none',
  sm: '0 1px 2px rgba(0, 0, 0, 0.1)',
  md: '0 2px 4px rgba(0, 0, 0, 0.12)',
  lg: '0 4px 8px rgba(0, 0, 0, 0.14)',
};

// Transitions
export const transitions = {
  fast: '100ms ease-in-out',
  normal: '200ms ease-in-out',
  slow: '300ms ease-in-out',
};

/**
 * Token styles for components - uses CSS variable fallbacks
 * so values can be overridden from parent elements (theming).
 *
 * Components inherit --avgrd-* variables from their ancestors,
 * falling back to defaults if not set.
 */
export const tokenStyles = css`
  :host {
    /* Typography - these are safe to set as they rarely change with theme */
    --avgrd-font-family: 'PT Sans', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    --avgrd-font-size-xs: 0.75rem;
    --avgrd-font-size-sm: 0.8125rem;
    --avgrd-font-size-md: 0.875rem;
    --avgrd-font-size-lg: 1rem;
    --avgrd-font-size-xl: 1.25rem;

    /* Spacing */
    --avgrd-spacing-none: 0;
    --avgrd-spacing-xs: 0.25rem;
    --avgrd-spacing-sm: 0.5rem;
    --avgrd-spacing-md: 0.75rem;
    --avgrd-spacing-lg: 1rem;
    --avgrd-spacing-xl: 1.5rem;
    --avgrd-spacing-xxl: 2rem;

    /* Border radius */
    --avgrd-radius-none: 0;
    --avgrd-radius-sm: 2px;
    --avgrd-radius-md: 4px;
    --avgrd-radius-lg: 6px;

    /* Shadows */
    --avgrd-shadow-none: none;
    --avgrd-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.1);
    --avgrd-shadow-md: 0 2px 4px rgba(0, 0, 0, 0.12);
    --avgrd-shadow-lg: 0 4px 8px rgba(0, 0, 0, 0.14);

    /* Transitions */
    --avgrd-transition-fast: 100ms ease-in-out;
    --avgrd-transition-normal: 200ms ease-in-out;
    --avgrd-transition-slow: 300ms ease-in-out;
  }
`;

/**
 * Global CSS string to be injected into the document.
 * This sets the default color tokens at :root level so they can
 * be inherited by all components and overridden by themes.
 */
export const globalTokensCSS = `
:root {
  /* Colors - defined at root so they can be overridden and inherited */
  --avgrd-color-primary: ${colors.primary};
  --avgrd-color-primary-hover: ${colors.primaryHover};
  --avgrd-color-primary-active: ${colors.primaryActive};

  --avgrd-color-background: ${colors.background};
  --avgrd-color-surface: ${colors.surface};
  --avgrd-color-border: ${colors.border};
  --avgrd-color-border-focus: ${colors.borderFocus};

  --avgrd-color-text-primary: ${colors.textPrimary};
  --avgrd-color-text-secondary: ${colors.textSecondary};
  --avgrd-color-text-disabled: ${colors.textDisabled};
  --avgrd-color-text-on-primary: ${colors.textOnPrimary};

  --avgrd-color-success: ${colors.success};
  --avgrd-color-warning: ${colors.warning};
  --avgrd-color-error: ${colors.error};
  --avgrd-color-info: ${colors.info};

  --avgrd-color-disabled: ${colors.disabled};
  --avgrd-color-disabled-border: ${colors.disabledBorder};
}
`;

/**
 * Initialize global tokens - call once when your app starts.
 * This injects the default color tokens into the document head.
 */
let initialized = false;
export function initAvgrdTokens(): void {
  if (initialized) return;

  const style = document.createElement('style');
  style.id = 'avgrd-global-tokens';
  style.textContent = globalTokensCSS;
  document.head.appendChild(style);
  initialized = true;
}

/**
 * Update global tokens dynamically (for theming)
 */
export function setGlobalTokens(tokens: Partial<typeof colors>): void {
  const root = document.documentElement;

  if (tokens.primary) {
    root.style.setProperty('--avgrd-color-primary', tokens.primary);
    root.style.setProperty('--avgrd-color-border-focus', tokens.primary);
    root.style.setProperty('--avgrd-color-info', tokens.primary);
  }
  if (tokens.primaryHover) {
    root.style.setProperty('--avgrd-color-primary-hover', tokens.primaryHover);
  }
  if (tokens.primaryActive) {
    root.style.setProperty('--avgrd-color-primary-active', tokens.primaryActive);
  }
  if (tokens.background) {
    root.style.setProperty('--avgrd-color-background', tokens.background);
  }
  if (tokens.surface) {
    root.style.setProperty('--avgrd-color-surface', tokens.surface);
  }
  if (tokens.border) {
    root.style.setProperty('--avgrd-color-border', tokens.border);
  }
  if (tokens.textPrimary) {
    root.style.setProperty('--avgrd-color-text-primary', tokens.textPrimary);
  }
  if (tokens.textSecondary) {
    root.style.setProperty('--avgrd-color-text-secondary', tokens.textSecondary);
  }
}
