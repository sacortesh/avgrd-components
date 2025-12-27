import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-context-menu';
import './avgrd-menu-item';
import './avgrd-menu-divider';
import '../button/avgrd-button';
import '../panel/avgrd-panel';

const meta: Meta = {
  title: 'Components/ContextMenu',
  component: 'avgrd-context-menu',
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj;

export const RightClickDemo: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('demo-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <avgrd-panel
        border="single"
        padding="xl"
        background="surface"
        style="width: 400px; height: 200px; display: flex; align-items: center; justify-content: center;"
        @contextmenu=${handleContextMenu}
      >
        <span style="color: var(--avgrd-color-text-secondary);">
          Right-click anywhere in this area
        </span>
      </avgrd-panel>

      <avgrd-context-menu id="demo-menu">
        <avgrd-menu-item shortcut="Ctrl+X">Cut</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+C">Copy</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+V">Paste</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item>Select All</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item danger>Delete</avgrd-menu-item>
      </avgrd-context-menu>
    `;
  },
};

export const AnchorToButton: Story = {
  render: () => {
    const handleClick = (e: MouseEvent) => {
      const button = e.currentTarget as HTMLElement;
      const menu = document.getElementById('anchor-menu') as any;
      menu?.openAtElement(button, 'start');
    };

    return html`
      <div style="display: flex; gap: 16px;">
        <avgrd-button @click=${handleClick}>
          Open Menu ▼
        </avgrd-button>

        <avgrd-context-menu id="anchor-menu">
          <avgrd-menu-item>New File</avgrd-menu-item>
          <avgrd-menu-item>New Folder</avgrd-menu-item>
          <avgrd-menu-divider></avgrd-menu-divider>
          <avgrd-menu-item>Import...</avgrd-menu-item>
          <avgrd-menu-item>Export...</avgrd-menu-item>
        </avgrd-context-menu>
      </div>
    `;
  },
};

export const WithShortcuts: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('shortcuts-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <avgrd-panel
        border="single"
        padding="xl"
        background="surface"
        style="width: 400px;"
        @contextmenu=${handleContextMenu}
      >
        Right-click for edit menu
      </avgrd-panel>

      <avgrd-context-menu id="shortcuts-menu">
        <avgrd-menu-item shortcut="Ctrl+Z">Undo</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+Y">Redo</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item shortcut="Ctrl+X">Cut</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+C">Copy</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+V">Paste</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+Shift+V">Paste Special</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item shortcut="Ctrl+A">Select All</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+F">Find...</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+H">Replace...</avgrd-menu-item>
      </avgrd-context-menu>
    `;
  },
};

export const DisabledItems: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('disabled-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <avgrd-panel
        border="single"
        padding="xl"
        background="surface"
        style="width: 400px;"
        @contextmenu=${handleContextMenu}
      >
        Right-click (some items disabled)
      </avgrd-panel>

      <avgrd-context-menu id="disabled-menu">
        <avgrd-menu-item>Open</avgrd-menu-item>
        <avgrd-menu-item>Edit</avgrd-menu-item>
        <avgrd-menu-item disabled>Share (requires login)</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item>Download</avgrd-menu-item>
        <avgrd-menu-item disabled>Move to Trash</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item danger disabled>Delete Forever</avgrd-menu-item>
      </avgrd-context-menu>
    `;
  },
};

export const DangerItems: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('danger-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <avgrd-panel
        border="single"
        padding="xl"
        background="surface"
        style="width: 400px;"
        @contextmenu=${handleContextMenu}
      >
        Right-click for file actions
      </avgrd-panel>

      <avgrd-context-menu id="danger-menu">
        <avgrd-menu-item>Rename</avgrd-menu-item>
        <avgrd-menu-item>Duplicate</avgrd-menu-item>
        <avgrd-menu-item>Move to...</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item danger>Move to Trash</avgrd-menu-item>
        <avgrd-menu-item danger>Delete Permanently</avgrd-menu-item>
      </avgrd-context-menu>
    `;
  },
};

export const AutoPositioning: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('position-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <div style="padding: 20px;">
        <p style="margin-bottom: 16px; color: var(--avgrd-color-text-secondary);">
          Right-click near the edges to see the menu auto-flip to stay in viewport.
        </p>
        <avgrd-panel
          border="single"
          background="surface"
          style="width: 100%; height: 300px; display: flex; align-items: center; justify-content: center;"
          @contextmenu=${handleContextMenu}
        >
          <span>Right-click anywhere - try corners and edges!</span>
        </avgrd-panel>

        <avgrd-context-menu id="position-menu">
          <avgrd-menu-item>Item One</avgrd-menu-item>
          <avgrd-menu-item>Item Two</avgrd-menu-item>
          <avgrd-menu-item>Item Three</avgrd-menu-item>
          <avgrd-menu-divider></avgrd-menu-divider>
          <avgrd-menu-item>Item Four</avgrd-menu-item>
          <avgrd-menu-item>Item Five</avgrd-menu-item>
          <avgrd-menu-item>Item Six</avgrd-menu-item>
          <avgrd-menu-divider></avgrd-menu-divider>
          <avgrd-menu-item>Item Seven</avgrd-menu-item>
          <avgrd-menu-item>Item Eight</avgrd-menu-item>
        </avgrd-context-menu>
      </div>
    `;
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const FileExplorerMenu: Story = {
  render: () => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      const menu = document.getElementById('explorer-menu') as any;
      menu?.openAtCursor(e);
    };

    return html`
      <avgrd-panel
        border="single"
        padding="md"
        background="surface"
        layout="stack-v"
        style="width: 300px;"
        @contextmenu=${handleContextMenu}
      >
        <div style="padding: 8px; background: var(--avgrd-color-background);">📁 Documents</div>
        <div style="padding: 8px;">📄 report.docx</div>
        <div style="padding: 8px;">📄 budget.xlsx</div>
        <div style="padding: 8px;">📁 Images</div>
        <div style="padding: 8px; color: var(--avgrd-color-text-secondary); font-size: 12px;">
          Right-click any item
        </div>
      </avgrd-panel>

      <avgrd-context-menu id="explorer-menu">
        <avgrd-menu-item>Open</avgrd-menu-item>
        <avgrd-menu-item>Open With...</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item shortcut="Ctrl+X">Cut</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+C">Copy</avgrd-menu-item>
        <avgrd-menu-item shortcut="Ctrl+V">Paste</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item shortcut="F2">Rename</avgrd-menu-item>
        <avgrd-menu-item danger shortcut="Del">Delete</avgrd-menu-item>
        <avgrd-menu-divider></avgrd-menu-divider>
        <avgrd-menu-item>Properties</avgrd-menu-item>
      </avgrd-context-menu>
    `;
  },
};
