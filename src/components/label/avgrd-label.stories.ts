import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-label';
import '../textbox/avgrd-textbox';
import '../panel/avgrd-panel';

const meta: Meta = {
  title: 'Components/Label',
  component: 'avgrd-label',
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Text content (alternative to slot)',
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Font size',
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'disabled', 'accent', 'success', 'warning', 'error'],
      description: 'Text color',
    },
    bold: {
      control: { type: 'boolean' },
      description: 'Bold text',
    },
    nowrap: {
      control: { type: 'boolean' },
      description: 'Prevent text wrapping',
    },
    align: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'Text alignment',
    },
    block: {
      control: { type: 'boolean' },
      description: 'Display as block',
    },
  },
  args: {
    text: 'Label Text',
    size: 'md',
    color: 'primary',
    bold: false,
    nowrap: false,
    align: 'left',
    block: false,
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-label
      text=${args.text}
      size=${args.size}
      color=${args.color}
      ?bold=${args.bold}
      ?nowrap=${args.nowrap}
      align=${args.align}
      ?block=${args.block}
    ></avgrd-label>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-label size="xs">Extra Small (xs)</avgrd-label>
      <avgrd-label size="sm">Small (sm)</avgrd-label>
      <avgrd-label size="md">Medium (md) - Default</avgrd-label>
      <avgrd-label size="lg">Large (lg)</avgrd-label>
      <avgrd-label size="xl">Extra Large (xl)</avgrd-label>
    </avgrd-panel>
  `,
};

export const Colors: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-label color="primary">Primary - Default text color</avgrd-label>
      <avgrd-label color="secondary">Secondary - Muted text</avgrd-label>
      <avgrd-label color="disabled">Disabled - Grayed out</avgrd-label>
      <avgrd-label color="accent">Accent - Theme primary color</avgrd-label>
      <avgrd-label color="success">Success - Green</avgrd-label>
      <avgrd-label color="warning">Warning - Orange</avgrd-label>
      <avgrd-label color="error">Error - Red</avgrd-label>
    </avgrd-panel>
  `,
};

export const Bold: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-label>Regular weight text</avgrd-label>
      <avgrd-label bold>Bold weight text</avgrd-label>
      <avgrd-label size="lg" bold>Large bold heading</avgrd-label>
    </avgrd-panel>
  `,
};

export const WithTextbox: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single" style="width: 300px;">
      <div>
        <avgrd-label block bold>Username</avgrd-label>
        <avgrd-textbox placeholder="Enter username" style="width: 100%;"></avgrd-textbox>
      </div>
      <div>
        <avgrd-label block bold>Password</avgrd-label>
        <avgrd-textbox type="password" placeholder="Enter password" style="width: 100%;"></avgrd-textbox>
      </div>
      <avgrd-label size="sm" color="secondary">
        Password must be at least 8 characters
      </avgrd-label>
    </avgrd-panel>
  `,
};

export const StatusMessages: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single" style="width: 350px;">
      <avgrd-label color="success" bold>✓ Changes saved successfully</avgrd-label>
      <avgrd-label color="warning" bold>⚠ Your session will expire in 5 minutes</avgrd-label>
      <avgrd-label color="error" bold>✕ Failed to connect to server</avgrd-label>
      <avgrd-label color="accent">ℹ Click here for more information</avgrd-label>
    </avgrd-panel>
  `,
};

export const Truncation: Story = {
  render: () => html`
    <avgrd-panel padding="md" background="surface" border="single" style="width: 200px;">
      <avgrd-label nowrap block>
        This is a very long label text that should be truncated with ellipsis when it overflows
      </avgrd-label>
    </avgrd-panel>
  `,
};

export const Alignment: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single" style="width: 300px;">
      <avgrd-label block align="left">Left aligned (default)</avgrd-label>
      <avgrd-label block align="center">Center aligned</avgrd-label>
      <avgrd-label block align="right">Right aligned</avgrd-label>
    </avgrd-panel>
  `,
};
