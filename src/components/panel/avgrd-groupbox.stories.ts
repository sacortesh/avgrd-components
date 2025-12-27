import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-groupbox';
import '../button/avgrd-button';
import '../textbox/avgrd-textbox';

const meta: Meta = {
  title: 'Components/GroupBox',
  component: 'avgrd-groupbox',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Title displayed in the border',
    },
    border: {
      control: { type: 'select' },
      options: ['single', 'etched'],
      description: 'Border style',
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Internal padding',
    },
    layout: {
      control: { type: 'select' },
      options: ['default', 'flow', 'stack-v', 'stack-h'],
      description: 'Child layout mode',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the groupbox and contents',
    },
  },
  args: {
    label: 'Group Title',
    border: 'single',
    padding: 'md',
    layout: 'default',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-groupbox
      label=${args.label}
      border=${args.border}
      padding=${args.padding}
      layout=${args.layout}
      ?disabled=${args.disabled}
    >
      <p style="margin: 0;">GroupBox content goes here</p>
    </avgrd-groupbox>
  `,
};

export const LoginForm: Story = {
  render: () => html`
    <avgrd-groupbox label="Login" layout="stack-v" style="width: 280px;">
      <avgrd-textbox label="Username" placeholder="Enter username"></avgrd-textbox>
      <avgrd-textbox label="Password" type="password" placeholder="Enter password"></avgrd-textbox>
      <div style="display: flex; gap: 8px; justify-content: flex-end; margin-top: 8px;">
        <avgrd-button>Cancel</avgrd-button>
        <avgrd-button variant="primary">Login</avgrd-button>
      </div>
    </avgrd-groupbox>
  `,
};

export const UserSettings: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; flex-wrap: wrap;">
      <avgrd-groupbox label="Personal Information" layout="stack-v" style="width: 280px;">
        <avgrd-textbox label="First Name" value="John"></avgrd-textbox>
        <avgrd-textbox label="Last Name" value="Doe"></avgrd-textbox>
        <avgrd-textbox label="Email" type="email" value="john@example.com"></avgrd-textbox>
      </avgrd-groupbox>

      <avgrd-groupbox label="Account Settings" layout="stack-v" style="width: 280px;">
        <avgrd-textbox label="Username" value="johndoe"></avgrd-textbox>
        <avgrd-textbox label="New Password" type="password"></avgrd-textbox>
        <avgrd-textbox label="Confirm Password" type="password"></avgrd-textbox>
      </avgrd-groupbox>
    </div>
  `,
};

export const EtchedBorder: Story = {
  render: () => html`
    <avgrd-groupbox label="Etched Style" border="etched" layout="stack-v" style="width: 280px;">
      <avgrd-textbox label="Field 1"></avgrd-textbox>
      <avgrd-textbox label="Field 2"></avgrd-textbox>
    </avgrd-groupbox>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <avgrd-groupbox label="Disabled Group" layout="stack-v" disabled style="width: 280px;">
      <avgrd-textbox label="Username" value="Cannot edit"></avgrd-textbox>
      <avgrd-textbox label="Password" type="password" value="secret"></avgrd-textbox>
      <avgrd-button variant="primary">Submit</avgrd-button>
    </avgrd-groupbox>
  `,
};

export const HorizontalLayout: Story = {
  render: () => html`
    <avgrd-groupbox label="Actions" layout="stack-h">
      <avgrd-button>New</avgrd-button>
      <avgrd-button>Open</avgrd-button>
      <avgrd-button>Save</avgrd-button>
      <avgrd-button>Delete</avgrd-button>
    </avgrd-groupbox>
  `,
};
