import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-textbox';

const meta: Meta = {
  title: 'Components/Textbox',
  component: 'avgrd-textbox',
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'text' },
      description: 'Current value of the textbox',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text',
    },
    label: {
      control: { type: 'text' },
      description: 'Label displayed above the input',
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number', 'tel', 'url'],
      description: 'Input type',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the textbox is disabled',
    },
    readonly: {
      control: { type: 'boolean' },
      description: 'Whether the textbox is read-only',
    },
    multiline: {
      control: { type: 'boolean' },
      description: 'Render as textarea',
    },
    maxlength: {
      control: { type: 'number' },
      description: 'Maximum character length',
    },
    rows: {
      control: { type: 'number' },
      description: 'Number of rows (multiline only)',
    },
  },
  args: {
    value: '',
    placeholder: 'Enter text...',
    label: '',
    type: 'text',
    disabled: false,
    readonly: false,
    multiline: false,
    rows: 3,
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-textbox
      .value=${args.value}
      placeholder=${args.placeholder}
      label=${args.label}
      type=${args.type}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?multiline=${args.multiline}
      .maxlength=${args.maxlength}
      .rows=${args.rows}
    ></avgrd-textbox>
  `,
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
  },
  render: (args) => html`
    <avgrd-textbox
      label=${args.label}
      placeholder=${args.placeholder}
    ></avgrd-textbox>
  `,
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter password',
  },
  render: (args) => html`
    <avgrd-textbox
      type=${args.type}
      label=${args.label}
      placeholder=${args.placeholder}
    ></avgrd-textbox>
  `,
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: 'Cannot edit this',
    label: 'Disabled field',
  },
  render: (args) => html`
    <avgrd-textbox
      .value=${args.value}
      label=${args.label}
      ?disabled=${args.disabled}
    ></avgrd-textbox>
  `,
};

export const ReadOnly: Story = {
  args: {
    readonly: true,
    value: 'Read-only value',
    label: 'Read-only field',
  },
  render: (args) => html`
    <avgrd-textbox
      .value=${args.value}
      label=${args.label}
      ?readonly=${args.readonly}
    ></avgrd-textbox>
  `,
};

export const Multiline: Story = {
  args: {
    multiline: true,
    label: 'Description',
    placeholder: 'Enter a longer description...',
    rows: 4,
  },
  render: (args) => html`
    <avgrd-textbox
      ?multiline=${args.multiline}
      label=${args.label}
      placeholder=${args.placeholder}
      .rows=${args.rows}
    ></avgrd-textbox>
  `,
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 300px;">
      <avgrd-textbox placeholder="Default textbox"></avgrd-textbox>
      <avgrd-textbox label="With Label" placeholder="Enter value"></avgrd-textbox>
      <avgrd-textbox type="password" label="Password" placeholder="Enter password"></avgrd-textbox>
      <avgrd-textbox label="Disabled" value="Cannot edit" disabled></avgrd-textbox>
      <avgrd-textbox label="Read-only" value="Read only text" readonly></avgrd-textbox>
      <avgrd-textbox label="Multiline" placeholder="Enter description..." multiline rows="3"></avgrd-textbox>
    </div>
  `,
};
