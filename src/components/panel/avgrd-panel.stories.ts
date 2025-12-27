import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-panel';
import './avgrd-groupbox';
import '../button/avgrd-button';
import '../textbox/avgrd-textbox';

const meta: Meta = {
  title: 'Components/Panel',
  component: 'avgrd-panel',
  tags: ['autodocs'],
  argTypes: {
    border: {
      control: { type: 'select' },
      options: ['none', 'single', 'raised', 'sunken', 'etched'],
      description: 'Border style',
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Internal padding',
    },
    background: {
      control: { type: 'select' },
      options: ['transparent', 'surface', 'background'],
      description: 'Background color',
    },
    layout: {
      control: { type: 'select' },
      options: ['default', 'flow', 'stack-v', 'stack-h'],
      description: 'Child layout mode',
    },
  },
  args: {
    border: 'single',
    padding: 'md',
    background: 'surface',
    layout: 'default',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-panel
      border=${args.border}
      padding=${args.padding}
      background=${args.background}
      layout=${args.layout}
    >
      <p style="margin: 0;">Panel content goes here</p>
    </avgrd-panel>
  `,
};

export const BorderStyles: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; flex-wrap: wrap;">
      <avgrd-panel border="none" padding="md" background="surface" style="min-width: 120px;">
        <span>None</span>
      </avgrd-panel>
      <avgrd-panel border="single" padding="md" background="surface" style="min-width: 120px;">
        <span>Single</span>
      </avgrd-panel>
      <avgrd-panel border="raised" padding="md" background="surface" style="min-width: 120px;">
        <span>Raised</span>
      </avgrd-panel>
      <avgrd-panel border="sunken" padding="md" background="surface" style="min-width: 120px;">
        <span>Sunken</span>
      </avgrd-panel>
      <avgrd-panel border="etched" padding="md" background="surface" style="min-width: 120px;">
        <span>Etched</span>
      </avgrd-panel>
    </div>
  `,
};

export const StackVertical: Story = {
  render: () => html`
    <avgrd-panel border="single" padding="md" background="surface" layout="stack-v" style="width: 250px;">
      <avgrd-textbox label="First Name" placeholder="Enter first name"></avgrd-textbox>
      <avgrd-textbox label="Last Name" placeholder="Enter last name"></avgrd-textbox>
      <avgrd-textbox label="Email" type="email" placeholder="Enter email"></avgrd-textbox>
      <avgrd-button variant="primary">Submit</avgrd-button>
    </avgrd-panel>
  `,
};

export const StackHorizontal: Story = {
  render: () => html`
    <avgrd-panel border="single" padding="md" background="surface" layout="stack-h">
      <avgrd-button>Button 1</avgrd-button>
      <avgrd-button>Button 2</avgrd-button>
      <avgrd-button>Button 3</avgrd-button>
    </avgrd-panel>
  `,
};

export const FlowLayout: Story = {
  render: () => html`
    <avgrd-panel border="single" padding="md" background="surface" layout="flow" style="width: 300px;">
      <avgrd-button>Action 1</avgrd-button>
      <avgrd-button>Action 2</avgrd-button>
      <avgrd-button>Action 3</avgrd-button>
      <avgrd-button>Action 4</avgrd-button>
      <avgrd-button>Action 5</avgrd-button>
    </avgrd-panel>
  `,
};

export const NestedPanels: Story = {
  render: () => html`
    <avgrd-panel border="single" padding="md" background="surface" layout="stack-v" style="width: 400px;">
      <avgrd-panel border="sunken" padding="sm" background="background">
        <p style="margin: 0;">Sunken inner panel</p>
      </avgrd-panel>
      <avgrd-panel border="raised" padding="sm" background="surface">
        <p style="margin: 0;">Raised inner panel</p>
      </avgrd-panel>
    </avgrd-panel>
  `,
};
