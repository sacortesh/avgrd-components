import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-checkbox';
import '../panel/avgrd-panel';

const meta: Meta = {
  title: 'Components/Checkbox',
  component: 'avgrd-checkbox',
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: { type: 'boolean' },
      description: 'Whether the checkbox is checked',
    },
    indeterminate: {
      control: { type: 'boolean' },
      description: 'Indeterminate state',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the checkbox is disabled',
    },
    value: {
      control: { type: 'text' },
      description: 'Value associated with the checkbox',
    },
  },
  args: {
    checked: false,
    indeterminate: false,
    disabled: false,
    value: '',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-checkbox
      ?checked=${args.checked}
      ?indeterminate=${args.indeterminate}
      ?disabled=${args.disabled}
      value=${args.value}
    >
      Checkbox label
    </avgrd-checkbox>
  `,
};

export const Checked: Story = {
  render: () => html`
    <avgrd-checkbox checked>Checked checkbox</avgrd-checkbox>
  `,
};

export const Indeterminate: Story = {
  render: () => html`
    <avgrd-checkbox indeterminate>Indeterminate state</avgrd-checkbox>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-checkbox disabled>Disabled unchecked</avgrd-checkbox>
      <avgrd-checkbox disabled checked>Disabled checked</avgrd-checkbox>
      <avgrd-checkbox disabled indeterminate>Disabled indeterminate</avgrd-checkbox>
    </avgrd-panel>
  `,
};

export const AllStates: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-checkbox>Unchecked</avgrd-checkbox>
      <avgrd-checkbox checked>Checked</avgrd-checkbox>
      <avgrd-checkbox indeterminate>Indeterminate</avgrd-checkbox>
      <avgrd-checkbox disabled>Disabled</avgrd-checkbox>
      <avgrd-checkbox disabled checked>Disabled checked</avgrd-checkbox>
    </avgrd-panel>
  `,
};

export const SettingsForm: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single" style="width: 300px;">
      <strong>Notification Settings</strong>
      <avgrd-checkbox checked>Email notifications</avgrd-checkbox>
      <avgrd-checkbox checked>Push notifications</avgrd-checkbox>
      <avgrd-checkbox>SMS notifications</avgrd-checkbox>
      <avgrd-checkbox disabled>Desktop notifications (unavailable)</avgrd-checkbox>
    </avgrd-panel>
  `,
};

export const SelectAll: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single" style="width: 300px;">
      <avgrd-checkbox indeterminate><strong>Select All</strong></avgrd-checkbox>
      <div style="margin-left: 24px; display: flex; flex-direction: column; gap: 8px;">
        <avgrd-checkbox checked>Item 1</avgrd-checkbox>
        <avgrd-checkbox checked>Item 2</avgrd-checkbox>
        <avgrd-checkbox>Item 3</avgrd-checkbox>
        <avgrd-checkbox>Item 4</avgrd-checkbox>
      </div>
    </avgrd-panel>
  `,
};
