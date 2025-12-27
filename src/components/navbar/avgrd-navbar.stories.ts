import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-navbar';
import './avgrd-navbar-item';
import './avgrd-navbar-profile';

const meta: Meta = {
  title: 'Compositions/Navbar',
  component: 'avgrd-navbar',
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Application title',
    },
  },
  args: {
    title: 'My Application',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-navbar title=${args.title}>
      <avgrd-navbar-item active>Dashboard</avgrd-navbar-item>
      <avgrd-navbar-item>Projects</avgrd-navbar-item>
      <avgrd-navbar-item>Reports</avgrd-navbar-item>
      <avgrd-navbar-item>Settings</avgrd-navbar-item>

      <span slot="status">● Connected</span>

      <avgrd-navbar-profile slot="profile" name="John Doe" caret></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const MinimalNavbar: Story = {
  render: () => html`
    <avgrd-navbar>
      <avgrd-navbar-item active>Home</avgrd-navbar-item>
      <avgrd-navbar-item>About</avgrd-navbar-item>
      <avgrd-navbar-item>Contact</avgrd-navbar-item>

      <avgrd-navbar-profile slot="profile" name="User"></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const WithStatusIndicators: Story = {
  render: () => html`
    <avgrd-navbar title="Admin Panel">
      <avgrd-navbar-item active>Overview</avgrd-navbar-item>
      <avgrd-navbar-item>Users</avgrd-navbar-item>
      <avgrd-navbar-item>Logs</avgrd-navbar-item>

      <span slot="status" style="color: var(--avgrd-color-success);">● Online</span>
      <span slot="status">v2.1.0</span>
      <span slot="status">3 notifications</span>

      <avgrd-navbar-profile slot="profile" name="Admin"></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const DisabledItems: Story = {
  render: () => html`
    <avgrd-navbar title="App">
      <avgrd-navbar-item active>Dashboard</avgrd-navbar-item>
      <avgrd-navbar-item>Projects</avgrd-navbar-item>
      <avgrd-navbar-item disabled>Premium Feature</avgrd-navbar-item>
      <avgrd-navbar-item disabled>Another Locked</avgrd-navbar-item>

      <avgrd-navbar-profile slot="profile" name="Free User"></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const NoTitle: Story = {
  render: () => html`
    <avgrd-navbar>
      <avgrd-navbar-item active>Files</avgrd-navbar-item>
      <avgrd-navbar-item>Shared</avgrd-navbar-item>
      <avgrd-navbar-item>Recent</avgrd-navbar-item>
      <avgrd-navbar-item>Trash</avgrd-navbar-item>

      <span slot="status">50 GB free</span>

      <avgrd-navbar-profile slot="profile" name="Storage User" caret></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const AvatarProfile: Story = {
  render: () => html`
    <avgrd-navbar title="Social App">
      <avgrd-navbar-item active>Feed</avgrd-navbar-item>
      <avgrd-navbar-item>Messages</avgrd-navbar-item>
      <avgrd-navbar-item>Friends</avgrd-navbar-item>

      <span slot="status" style="color: var(--avgrd-color-warning);">2 pending</span>

      <avgrd-navbar-profile
        slot="profile"
        name="Jane Smith"
        avatar="https://i.pravatar.cc/48?u=jane"
        caret
      ></avgrd-navbar-profile>
    </avgrd-navbar>
  `,
};

export const FullPageExample: Story = {
  render: () => html`
    <div style="height: 400px; display: flex; flex-direction: column; border: 1px solid var(--avgrd-color-border);">
      <avgrd-navbar title="Project Manager">
        <avgrd-navbar-item active>Dashboard</avgrd-navbar-item>
        <avgrd-navbar-item>Tasks</avgrd-navbar-item>
        <avgrd-navbar-item>Team</avgrd-navbar-item>
        <avgrd-navbar-item>Calendar</avgrd-navbar-item>

        <span slot="status" style="color: var(--avgrd-color-success);">● Synced</span>

        <avgrd-navbar-profile slot="profile" name="Project Lead" caret></avgrd-navbar-profile>
      </avgrd-navbar>

      <div style="flex: 1; padding: 16px; background: var(--avgrd-color-background);">
        <h2 style="margin: 0 0 16px 0; font-size: 18px;">Dashboard</h2>
        <p style="color: var(--avgrd-color-text-secondary); margin: 0;">
          Page content goes here...
        </p>
      </div>
    </div>
  `,
};
