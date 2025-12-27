import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-button';

const meta: Meta = {
  title: 'Components/Button',
  component: 'avgrd-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'primary', 'flat'],
      description: 'Button style variant',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the button is disabled',
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
      description: 'Button type for form submission',
    },
  },
  args: {
    variant: 'default',
    disabled: false,
    type: 'button',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    variant: 'default',
  },
  render: (args) => html`
    <avgrd-button variant=${args.variant} ?disabled=${args.disabled} type=${args.type}>
      Button
    </avgrd-button>
  `,
};

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
  render: (args) => html`
    <avgrd-button variant=${args.variant} ?disabled=${args.disabled}>
      Primary Button
    </avgrd-button>
  `,
};

export const Flat: Story = {
  args: {
    variant: 'flat',
  },
  render: (args) => html`
    <avgrd-button variant=${args.variant} ?disabled=${args.disabled}>
      Flat Button
    </avgrd-button>
  `,
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => html`
    <avgrd-button variant=${args.variant} ?disabled=${args.disabled}>
      Disabled Button
    </avgrd-button>
  `,
};

export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 10px; align-items: center;">
      <avgrd-button variant="default">Default</avgrd-button>
      <avgrd-button variant="primary">Primary</avgrd-button>
      <avgrd-button variant="flat">Flat</avgrd-button>
      <avgrd-button disabled>Disabled</avgrd-button>
    </div>
  `,
};
