import type { Preview } from '@storybook/web-components';
import { html } from 'lit';
import { themes as avgrdThemes, darkModeCSS } from '../src/styles/themes';
import { initAvgrdTokens, colors } from '../src/styles/tokens';

// Load PT Sans font
const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';
fontLink.href = 'https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap';
document.head.appendChild(fontLink);

// Initialize global tokens on load
initAvgrdTokens();

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disable: true }, // We handle backgrounds via theme
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'default',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'default', title: 'Default (Blue)' },
          { value: 'green', title: 'Green' },
          { value: 'red', title: 'Red' },
          { value: 'purple', title: 'Purple' },
          { value: 'orange', title: 'Orange' },
          { value: 'teal', title: 'Teal' },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      name: 'Mode',
      description: 'Light or dark mode',
      defaultValue: 'light',
      toolbar: {
        icon: 'moon',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      const themeName = context.globals.theme || 'default';
      const mode = context.globals.mode || 'light';
      const isDark = mode === 'dark';

      const theme = avgrdThemes[themeName] || avgrdThemes.default;

      // Build inline styles to override :root variables
      const themeVars = `
        --avgrd-color-primary: ${theme.colors.primary};
        --avgrd-color-primary-hover: ${theme.colors.primaryHover};
        --avgrd-color-primary-active: ${theme.colors.primaryActive};
        --avgrd-color-border-focus: ${theme.colors.primary};
        --avgrd-color-info: ${theme.colors.primary};
        ${isDark ? `
        --avgrd-color-background: #1A1A1A;
        --avgrd-color-surface: #2D2D2D;
        --avgrd-color-border: #404040;
        --avgrd-color-text-primary: #FFFFFF;
        --avgrd-color-text-secondary: #A0A0A0;
        --avgrd-color-text-disabled: #6E6E6E;
        --avgrd-color-disabled: #3D3D3D;
        --avgrd-color-disabled-border: #4D4D4D;
        ` : `
        --avgrd-color-background: ${colors.background};
        --avgrd-color-surface: ${colors.surface};
        --avgrd-color-border: ${colors.border};
        --avgrd-color-text-primary: ${colors.textPrimary};
        --avgrd-color-text-secondary: ${colors.textSecondary};
        --avgrd-color-text-disabled: ${colors.textDisabled};
        --avgrd-color-disabled: ${colors.disabled};
        --avgrd-color-disabled-border: ${colors.disabledBorder};
        `}
      `;

      const bgColor = isDark ? '#1A1A1A' : '#F3F3F3';
      const textColor = isDark ? '#FFFFFF' : '#1A1A1A';

      return html`
        <div style="${themeVars} background-color: ${bgColor}; color: ${textColor}; padding: 1rem; min-height: 100px;">
          ${story()}
        </div>
      `;
    },
  ],
};

export default preview;
