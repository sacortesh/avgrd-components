import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-radio';
import './avgrd-radio-group';
import '../panel/avgrd-panel';
import '../panel/avgrd-groupbox';

const meta: Meta = {
  title: 'Components/Radio',
  component: 'avgrd-radio',
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: { type: 'boolean' },
      description: 'Whether the radio is checked',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the radio is disabled',
    },
    value: {
      control: { type: 'text' },
      description: 'Value associated with the radio',
    },
  },
  args: {
    checked: false,
    disabled: false,
    value: '',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-radio
      ?checked=${args.checked}
      ?disabled=${args.disabled}
      value=${args.value}
    >
      Radio option
    </avgrd-radio>
  `,
};

export const Checked: Story = {
  render: () => html`
    <avgrd-radio checked>Selected option</avgrd-radio>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <avgrd-panel layout="stack-v" padding="md" background="surface" border="single">
      <avgrd-radio disabled>Disabled unchecked</avgrd-radio>
      <avgrd-radio disabled checked>Disabled checked</avgrd-radio>
    </avgrd-panel>
  `,
};

export const RadioGroup: Story = {
  render: () => html`
    <avgrd-radio-group name="size" label="Select Size">
      <avgrd-radio value="small">Small</avgrd-radio>
      <avgrd-radio value="medium" checked>Medium</avgrd-radio>
      <avgrd-radio value="large">Large</avgrd-radio>
    </avgrd-radio-group>
  `,
};

export const HorizontalGroup: Story = {
  render: () => html`
    <avgrd-radio-group name="color" label="Choose Color" direction="horizontal">
      <avgrd-radio value="red">Red</avgrd-radio>
      <avgrd-radio value="green">Green</avgrd-radio>
      <avgrd-radio value="blue" checked>Blue</avgrd-radio>
      <avgrd-radio value="yellow">Yellow</avgrd-radio>
    </avgrd-radio-group>
  `,
};

export const WithGroupBox: Story = {
  render: () => html`
    <avgrd-groupbox label="Payment Method">
      <avgrd-radio-group name="payment">
        <avgrd-radio value="card" checked>Credit Card</avgrd-radio>
        <avgrd-radio value="paypal">PayPal</avgrd-radio>
        <avgrd-radio value="bank">Bank Transfer</avgrd-radio>
        <avgrd-radio value="crypto" disabled>Cryptocurrency (coming soon)</avgrd-radio>
      </avgrd-radio-group>
    </avgrd-groupbox>
  `,
};

export const MultipleGroups: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px;">
      <avgrd-groupbox label="Size">
        <avgrd-radio-group name="size">
          <avgrd-radio value="s">Small</avgrd-radio>
          <avgrd-radio value="m" checked>Medium</avgrd-radio>
          <avgrd-radio value="l">Large</avgrd-radio>
          <avgrd-radio value="xl">X-Large</avgrd-radio>
        </avgrd-radio-group>
      </avgrd-groupbox>

      <avgrd-groupbox label="Color">
        <avgrd-radio-group name="color">
          <avgrd-radio value="black" checked>Black</avgrd-radio>
          <avgrd-radio value="white">White</avgrd-radio>
          <avgrd-radio value="navy">Navy</avgrd-radio>
          <avgrd-radio value="gray">Gray</avgrd-radio>
        </avgrd-radio-group>
      </avgrd-groupbox>
    </div>
  `,
};

export const FormExample: Story = {
  render: () => html`
    <avgrd-panel padding="md" background="surface" border="single" style="width: 350px;">
      <h3 style="margin: 0 0 16px 0; font-size: 16px;">Subscription Plan</h3>

      <avgrd-radio-group name="plan">
        <avgrd-panel padding="sm" border="single" style="margin-bottom: 8px;">
          <avgrd-radio value="free" checked>
            <div>
              <strong>Free</strong>
              <div style="font-size: 12px; color: var(--avgrd-color-text-secondary);">
                Basic features, limited storage
              </div>
            </div>
          </avgrd-radio>
        </avgrd-panel>

        <avgrd-panel padding="sm" border="single" style="margin-bottom: 8px;">
          <avgrd-radio value="pro">
            <div>
              <strong>Pro - $9.99/mo</strong>
              <div style="font-size: 12px; color: var(--avgrd-color-text-secondary);">
                All features, 100GB storage
              </div>
            </div>
          </avgrd-radio>
        </avgrd-panel>

        <avgrd-panel padding="sm" border="single">
          <avgrd-radio value="enterprise">
            <div>
              <strong>Enterprise - $29.99/mo</strong>
              <div style="font-size: 12px; color: var(--avgrd-color-text-secondary);">
                Unlimited everything, priority support
              </div>
            </div>
          </avgrd-radio>
        </avgrd-panel>
      </avgrd-radio-group>
    </avgrd-panel>
  `,
};
