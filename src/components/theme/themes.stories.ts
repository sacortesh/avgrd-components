import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-theme-provider';
import '../button/avgrd-button';
import '../textbox/avgrd-textbox';
import '../panel/avgrd-panel';
import '../panel/avgrd-groupbox';

const meta: Meta = {
  title: 'Theming/Theme Provider',
  component: 'avgrd-theme-provider',
  tags: ['autodocs'],
  argTypes: {
    theme: {
      control: { type: 'select' },
      options: ['default', 'green', 'red', 'purple', 'orange', 'teal'],
      description: 'Color theme',
    },
    darkMode: {
      control: { type: 'boolean' },
      description: 'Enable dark mode',
    },
  },
  args: {
    theme: 'default',
    darkMode: false,
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-theme-provider theme=${args.theme} ?dark-mode=${args.darkMode}>
      <avgrd-groupbox label="Themed Components" layout="stack-v" style="width: 300px;">
        <avgrd-textbox label="Username" placeholder="Enter username"></avgrd-textbox>
        <avgrd-textbox label="Password" type="password" placeholder="Enter password"></avgrd-textbox>
        <div style="display: flex; gap: 8px; margin-top: 8px;">
          <avgrd-button>Cancel</avgrd-button>
          <avgrd-button variant="primary">Login</avgrd-button>
        </div>
      </avgrd-groupbox>
    </avgrd-theme-provider>
  `,
};

export const AllThemes: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
      ${['default', 'green', 'red', 'purple', 'orange', 'teal'].map(
        (theme) => html`
          <avgrd-theme-provider theme=${theme}>
            <avgrd-panel border="single" padding="md" background="surface" layout="stack-v">
              <strong style="text-transform: capitalize; margin-bottom: 8px;">${theme}</strong>
              <avgrd-button variant="primary">Primary</avgrd-button>
              <avgrd-button>Default</avgrd-button>
              <avgrd-textbox placeholder="Focus me..."></avgrd-textbox>
            </avgrd-panel>
          </avgrd-theme-provider>
        `
      )}
    </div>
  `,
};

export const DarkMode: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
      <avgrd-theme-provider theme="default" dark-mode>
        <avgrd-groupbox label="Default - Dark" layout="stack-v">
          <avgrd-textbox label="Email" placeholder="Enter email"></avgrd-textbox>
          <avgrd-button variant="primary">Submit</avgrd-button>
        </avgrd-groupbox>
      </avgrd-theme-provider>

      <avgrd-theme-provider theme="purple" dark-mode>
        <avgrd-groupbox label="Purple - Dark" layout="stack-v">
          <avgrd-textbox label="Email" placeholder="Enter email"></avgrd-textbox>
          <avgrd-button variant="primary">Submit</avgrd-button>
        </avgrd-groupbox>
      </avgrd-theme-provider>

      <avgrd-theme-provider theme="teal" dark-mode>
        <avgrd-groupbox label="Teal - Dark" layout="stack-v">
          <avgrd-textbox label="Email" placeholder="Enter email"></avgrd-textbox>
          <avgrd-button variant="primary">Submit</avgrd-button>
        </avgrd-groupbox>
      </avgrd-theme-provider>
    </div>
  `,
};

export const LightVsDark: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <avgrd-theme-provider theme="default">
        <avgrd-groupbox label="Light Mode" layout="stack-v">
          <avgrd-textbox label="Username"></avgrd-textbox>
          <avgrd-textbox label="Password" type="password"></avgrd-textbox>
          <div style="display: flex; gap: 8px;">
            <avgrd-button>Cancel</avgrd-button>
            <avgrd-button variant="primary">Login</avgrd-button>
          </div>
        </avgrd-groupbox>
      </avgrd-theme-provider>

      <avgrd-theme-provider theme="default" dark-mode>
        <avgrd-groupbox label="Dark Mode" layout="stack-v">
          <avgrd-textbox label="Username"></avgrd-textbox>
          <avgrd-textbox label="Password" type="password"></avgrd-textbox>
          <div style="display: flex; gap: 8px;">
            <avgrd-button>Cancel</avgrd-button>
            <avgrd-button variant="primary">Login</avgrd-button>
          </div>
        </avgrd-groupbox>
      </avgrd-theme-provider>
    </div>
  `,
};

export const CustomThemeTokens: Story = {
  render: () => html`
    <div>
      <p style="margin-bottom: 16px; color: #666;">
        You can also set tokens directly via CSS custom properties:
      </p>
      <avgrd-panel
        border="single"
        padding="md"
        background="surface"
        layout="stack-v"
        style="
          --avgrd-color-primary: #E91E63;
          --avgrd-color-primary-hover: #C2185B;
          --avgrd-color-primary-active: #AD1457;
          --avgrd-color-border-focus: #E91E63;
          width: 250px;
        "
      >
        <strong style="color: #E91E63;">Custom Pink Theme</strong>
        <avgrd-textbox label="Name" placeholder="Focus for pink outline"></avgrd-textbox>
        <avgrd-button variant="primary">Pink Button</avgrd-button>
      </avgrd-panel>
    </div>
  `,
};
