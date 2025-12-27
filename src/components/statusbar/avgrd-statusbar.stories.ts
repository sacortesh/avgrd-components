import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-statusbar';
import './avgrd-statusbar-item';

const meta: Meta = {
  title: 'Components/StatusBar',
  component: 'avgrd-statusbar',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'primary', 'dark'],
      description: 'Visual style variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the status bar',
    },
    resizable: {
      control: { type: 'boolean' },
      description: 'Show resize grip',
    },
  },
  args: {
    variant: 'default',
    size: 'md',
    resizable: false,
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-statusbar variant=${args.variant} size=${args.size} ?resizable=${args.resizable}>
      <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">Ln 1, Col 1</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const PrimaryVariant: Story = {
  render: () => html`
    <avgrd-statusbar variant="primary">
      <avgrd-statusbar-item>Application Ready</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">Version 1.0.0</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const DarkVariant: Story = {
  render: () => html`
    <avgrd-statusbar variant="dark">
      <avgrd-statusbar-item>untitled.txt</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">Ln 42, Col 15</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">Spaces: 2</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">LF</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const WithStatusIndicators: Story = {
  render: () => html`
    <avgrd-statusbar>
      <avgrd-statusbar-item status="success">Connected</avgrd-statusbar-item>
      <avgrd-statusbar-item separator>main branch</avgrd-statusbar-item>
      <avgrd-statusbar-item>No issues</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right" status="info">Syncing...</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const ClickableItems: Story = {
  render: () => html`
    <avgrd-statusbar>
      <avgrd-statusbar-item clickable @avgrd-click=${() => alert('Clicked!')}>
        Click me
      </avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right" clickable>Ln 1, Col 1</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right" clickable>Select Language</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const WithSeparators: Story = {
  render: () => html`
    <avgrd-statusbar>
      <avgrd-statusbar-item separator>File.txt</avgrd-statusbar-item>
      <avgrd-statusbar-item separator>Modified</avgrd-statusbar-item>
      <avgrd-statusbar-item>Saved</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right" separator>JavaScript</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">LF</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const AllStatuses: Story = {
  render: () => html`
    <avgrd-statusbar>
      <avgrd-statusbar-item status="success" separator>Success</avgrd-statusbar-item>
      <avgrd-statusbar-item status="warning" separator>Warning</avgrd-statusbar-item>
      <avgrd-statusbar-item status="error" separator>Error</avgrd-statusbar-item>
      <avgrd-statusbar-item status="info">Info</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">Small</p>
        <avgrd-statusbar size="sm">
          <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
          <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
        </avgrd-statusbar>
      </div>
      <div>
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">Medium (default)</p>
        <avgrd-statusbar size="md">
          <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
          <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
        </avgrd-statusbar>
      </div>
      <div>
        <p style="margin: 0 0 4px 0; font-size: 12px; color: #666;">Large</p>
        <avgrd-statusbar size="lg">
          <avgrd-statusbar-item>Ready</avgrd-statusbar-item>
          <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
        </avgrd-statusbar>
      </div>
    </div>
  `,
};

export const WithResizeGrip: Story = {
  render: () => html`
    <avgrd-statusbar resizable>
      <avgrd-statusbar-item>Resizable window</avgrd-statusbar-item>
      <avgrd-statusbar-item slot="right">Drag corner to resize</avgrd-statusbar-item>
    </avgrd-statusbar>
  `,
};

export const NotepadExample: Story = {
  render: () => html`
    <div style="height: 300px; display: flex; flex-direction: column; border: 1px solid var(--avgrd-color-border);">
      <div style="flex: 1; padding: 16px; background: #2b2b2b; color: #a9b7c6; font-family: monospace;">
        <p style="margin: 0;">Hello, World!</p>
        <p style="margin: 8px 0 0 0;">This is a sample notepad content.</p>
      </div>
      <avgrd-statusbar variant="dark">
        <avgrd-statusbar-item>document.txt</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right">Ln 2, Col 35</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right">Spaces: 4</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right">CRLF</avgrd-statusbar-item>
      </avgrd-statusbar>
    </div>
  `,
};

export const IDEExample: Story = {
  render: () => html`
    <div style="height: 300px; display: flex; flex-direction: column; border: 1px solid var(--avgrd-color-border);">
      <div style="flex: 1; padding: 16px; background: #1e1e1e; color: #d4d4d4; font-family: monospace; font-size: 13px;">
        <pre style="margin: 0;">function greet(name: string) {
  console.log(\`Hello, \${name}!\`);
}</pre>
      </div>
      <avgrd-statusbar variant="primary">
        <avgrd-statusbar-item status="success">No Problems</avgrd-statusbar-item>
        <avgrd-statusbar-item separator>main</avgrd-statusbar-item>
        <avgrd-statusbar-item>TypeScript</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right" clickable>Ln 3, Col 1</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right" clickable>Spaces: 2</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right">UTF-8</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right" clickable>LF</avgrd-statusbar-item>
        <avgrd-statusbar-item slot="right" clickable>Prettier</avgrd-statusbar-item>
      </avgrd-statusbar>
    </div>
  `,
};
