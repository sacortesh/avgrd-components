import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-tabcontrol';
import './avgrd-tab';
import './avgrd-tabpanel';

const meta: Meta = {
  title: 'Components/TabControl',
  component: 'avgrd-tabcontrol',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'dark'],
      description: 'Visual style variant',
    },
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom'],
      description: 'Tab bar position',
    },
    showAddButton: {
      control: { type: 'boolean' },
      description: 'Show add tab button',
    },
  },
  args: {
    variant: 'default',
    position: 'top',
    showAddButton: false,
  },
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <div style="height: 300px; border: 1px solid var(--avgrd-color-border);">
      <avgrd-tabcontrol
        variant=${args.variant}
        position=${args.position}
        ?show-add-button=${args.showAddButton}
      >
        <avgrd-tab label="Document.txt" active>
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Document.txt</h3>
            <p style="margin: 0; color: var(--avgrd-color-text-secondary);">
              This is the content of the first tab. You can put any content here.
            </p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Notes.md">
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Notes.md</h3>
            <p style="margin: 0; color: var(--avgrd-color-text-secondary);">
              This is the second tab content.
            </p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Config.json">
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Config.json</h3>
            <pre style="margin: 0; font-size: 13px;">{ "name": "example" }</pre>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const DarkVariant: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid #323232;">
      <avgrd-tabcontrol variant="dark">
        <avgrd-tab label="main.ts" active>
          <avgrd-tabpanel padding="md">
            <pre style="margin: 0; font-family: monospace; font-size: 13px; color: #a9b7c6;">
function main() {
  console.log('Hello, World!');
}

main();</pre>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="utils.ts">
          <avgrd-tabpanel padding="md">
            <pre style="margin: 0; font-family: monospace; font-size: 13px; color: #a9b7c6;">
export function add(a: number, b: number) {
  return a + b;
}</pre>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="types.ts">
          <avgrd-tabpanel padding="md">
            <pre style="margin: 0; font-family: monospace; font-size: 13px; color: #a9b7c6;">
export interface Config {
  name: string;
  version: string;
}</pre>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const CloseableTabs: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid var(--avgrd-color-border);">
      <avgrd-tabcontrol
        show-add-button
        @avgrd-tab-close=${(e: CustomEvent) => console.log('Close tab:', e.detail)}
        @avgrd-tab-add=${() => console.log('Add new tab')}
      >
        <avgrd-tab label="File 1.txt" active closeable>
          <avgrd-tabpanel padding="md">Content of File 1</avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="File 2.txt" closeable>
          <avgrd-tabpanel padding="md">Content of File 2</avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="File 3.txt" closeable>
          <avgrd-tabpanel padding="md">Content of File 3</avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const ModifiedIndicator: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid #323232;">
      <avgrd-tabcontrol variant="dark" show-add-button>
        <avgrd-tab label="saved.txt" active closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">This file is saved.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="modified.txt" closeable modified>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">This file has unsaved changes (blue dot).</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="also-modified.txt" closeable modified>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Another modified file.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const TabsAtBottom: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid var(--avgrd-color-border);">
      <avgrd-tabcontrol position="bottom">
        <avgrd-tab label="Overview" active>
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Overview</h3>
            <p style="margin: 0;">Tabs at the bottom of the container.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Details">
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Details</h3>
            <p style="margin: 0;">Second tab content.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Settings">
          <avgrd-tabpanel padding="md">
            <h3 style="margin: 0 0 8px 0;">Settings</h3>
            <p style="margin: 0;">Third tab content.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const ManyTabs: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid #323232;">
      <avgrd-tabcontrol variant="dark" show-add-button>
        <avgrd-tab label="index.ts" active closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Main entry point</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="components.ts" closeable modified>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Components file</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="styles.css" closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Stylesheet</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="utils.ts" closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Utilities</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="types.ts" closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Type definitions</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="constants.ts" closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Constants</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="helpers.ts" closeable modified>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Helper functions</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="config.json" closeable>
          <avgrd-tabpanel padding="md">
            <p style="color: #a9b7c6; margin: 0;">Configuration</p>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const NotepadExample: Story = {
  render: () => html`
    <div style="height: 400px; display: flex; flex-direction: column; border: 1px solid #323232;">
      <avgrd-tabcontrol variant="dark" show-add-button style="flex: 1;">
        <avgrd-tab label="untitled-1" active closeable modified>
          <avgrd-tabpanel>
            <textarea
              style="
                width: 100%;
                height: 100%;
                background: #2b2b2b;
                color: #a9b7c6;
                border: none;
                padding: 12px;
                font-family: 'Consolas', monospace;
                font-size: 14px;
                resize: none;
                outline: none;
                box-sizing: border-box;
              "
              placeholder="Start typing..."
            >Hello, World!

This is a notepad example using avgrd-tabcontrol.</textarea>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="notes.txt" closeable>
          <avgrd-tabpanel>
            <textarea
              style="
                width: 100%;
                height: 100%;
                background: #2b2b2b;
                color: #a9b7c6;
                border: none;
                padding: 12px;
                font-family: 'Consolas', monospace;
                font-size: 14px;
                resize: none;
                outline: none;
                box-sizing: border-box;
              "
            >My Notes

- Item 1
- Item 2
- Item 3</textarea>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};

export const DisabledTabs: Story = {
  render: () => html`
    <div style="height: 300px; border: 1px solid var(--avgrd-color-border);">
      <avgrd-tabcontrol>
        <avgrd-tab label="Active Tab" active>
          <avgrd-tabpanel padding="md">
            <p style="margin: 0;">This tab is active and enabled.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Enabled Tab">
          <avgrd-tabpanel padding="md">
            <p style="margin: 0;">This tab is enabled.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Disabled Tab" disabled>
          <avgrd-tabpanel padding="md">
            <p style="margin: 0;">This tab is disabled.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
        <avgrd-tab label="Another Disabled" disabled>
          <avgrd-tabpanel padding="md">
            <p style="margin: 0;">Also disabled.</p>
          </avgrd-tabpanel>
        </avgrd-tab>
      </avgrd-tabcontrol>
    </div>
  `,
};
