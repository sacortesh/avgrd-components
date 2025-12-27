import { css, unsafeCSS } from 'lit';

/**
 * Theme definitions for AVGRD components.
 * Each theme overrides the default CSS custom properties.
 */

export interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    primaryHover: string;
    primaryActive: string;
    success?: string;
    warning?: string;
    error?: string;
  };
}

/**
 * Available preset themes
 */
export const themes: Record<string, ThemeConfig> = {
  default: {
    name: 'Default (Blue)',
    colors: {
      primary: '#0078D4',
      primaryHover: '#106EBE',
      primaryActive: '#005A9E',
    },
  },
  green: {
    name: 'Green',
    colors: {
      primary: '#107C10',
      primaryHover: '#0E6B0E',
      primaryActive: '#094509',
    },
  },
  red: {
    name: 'Red',
    colors: {
      primary: '#D13438',
      primaryHover: '#A4262C',
      primaryActive: '#8B1A1F',
    },
  },
  purple: {
    name: 'Purple',
    colors: {
      primary: '#8764B8',
      primaryHover: '#744DA9',
      primaryActive: '#5C3D84',
    },
  },
  orange: {
    name: 'Orange',
    colors: {
      primary: '#FF8C00',
      primaryHover: '#D67A00',
      primaryActive: '#B36600',
    },
  },
  teal: {
    name: 'Teal',
    colors: {
      primary: '#008272',
      primaryHover: '#006D5B',
      primaryActive: '#005448',
    },
  },
  dark: {
    name: 'Dark Mode',
    colors: {
      primary: '#4CC2FF',
      primaryHover: '#3AA8E5',
      primaryActive: '#2890CC',
    },
  },
};

/**
 * Generate CSS for a theme
 */
export function generateThemeCSS(theme: ThemeConfig): string {
  return `
    --avgrd-color-primary: ${theme.colors.primary};
    --avgrd-color-primary-hover: ${theme.colors.primaryHover};
    --avgrd-color-primary-active: ${theme.colors.primaryActive};
    --avgrd-color-border-focus: ${theme.colors.primary};
    --avgrd-color-info: ${theme.colors.primary};
    ${theme.colors.success ? `--avgrd-color-success: ${theme.colors.success};` : ''}
    ${theme.colors.warning ? `--avgrd-color-warning: ${theme.colors.warning};` : ''}
    ${theme.colors.error ? `--avgrd-color-error: ${theme.colors.error};` : ''}
  `;
}

/**
 * Dark mode overrides - can be combined with any color theme
 */
export const darkModeCSS = `
  --avgrd-color-background: #1A1A1A;
  --avgrd-color-surface: #2D2D2D;
  --avgrd-color-border: #404040;
  --avgrd-color-text-primary: #FFFFFF;
  --avgrd-color-text-secondary: #A0A0A0;
  --avgrd-color-text-disabled: #6E6E6E;
  --avgrd-color-disabled: #3D3D3D;
  --avgrd-color-disabled-border: #4D4D4D;
`;

/**
 * Apply a theme to a container element
 */
export function applyTheme(element: HTMLElement, themeName: string, darkMode = false): void {
  const theme = themes[themeName] || themes.default;
  let cssText = generateThemeCSS(theme);

  if (darkMode) {
    cssText += darkModeCSS;
  }

  element.style.cssText = cssText;
}

/**
 * CSS for all theme classes (for use without JS)
 */
export const themeStyles = css`
  /* Default theme - already applied via tokens */

  /* Green theme */
  .theme-green {
    --avgrd-color-primary: #107C10;
    --avgrd-color-primary-hover: #0E6B0E;
    --avgrd-color-primary-active: #094509;
    --avgrd-color-border-focus: #107C10;
  }

  /* Red theme */
  .theme-red {
    --avgrd-color-primary: #D13438;
    --avgrd-color-primary-hover: #A4262C;
    --avgrd-color-primary-active: #8B1A1F;
    --avgrd-color-border-focus: #D13438;
  }

  /* Purple theme */
  .theme-purple {
    --avgrd-color-primary: #8764B8;
    --avgrd-color-primary-hover: #744DA9;
    --avgrd-color-primary-active: #5C3D84;
    --avgrd-color-border-focus: #8764B8;
  }

  /* Orange theme */
  .theme-orange {
    --avgrd-color-primary: #FF8C00;
    --avgrd-color-primary-hover: #D67A00;
    --avgrd-color-primary-active: #B36600;
    --avgrd-color-border-focus: #FF8C00;
  }

  /* Teal theme */
  .theme-teal {
    --avgrd-color-primary: #008272;
    --avgrd-color-primary-hover: #006D5B;
    --avgrd-color-primary-active: #005448;
    --avgrd-color-border-focus: #008272;
  }

  /* Dark mode modifier */
  .theme-dark {
    --avgrd-color-background: #1A1A1A;
    --avgrd-color-surface: #2D2D2D;
    --avgrd-color-border: #404040;
    --avgrd-color-text-primary: #FFFFFF;
    --avgrd-color-text-secondary: #A0A0A0;
    --avgrd-color-text-disabled: #6E6E6E;
    --avgrd-color-disabled: #3D3D3D;
    --avgrd-color-disabled-border: #4D4D4D;
  }
`;
