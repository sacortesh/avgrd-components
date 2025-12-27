# AVGRD Components - Development Philosophy

Quick reference guide for building new components in the AVGRD design system.

## Component Categories

### 1. Basic Components
Standalone, single-purpose UI elements. These are the building blocks.

**Examples:** `avgrd-button`, `avgrd-textbox`, `avgrd-label`, `avgrd-checkbox`, `avgrd-radio`

**Characteristics:**
- Extend `AvgrdElement` directly
- Single responsibility (one thing, done well)
- Self-contained styling
- Minimal or no child components
- Direct user interaction

### 2. Composition Components
Multi-part components that combine basic elements into cohesive UI patterns.

**Examples:** `avgrd-navbar` (with `avgrd-navbar-item`, `avgrd-navbar-profile`), `avgrd-context-menu` (with `avgrd-menu-item`, `avgrd-menu-divider`)

**Characteristics:**
- Parent component orchestrates child components
- Use slots for content projection
- Child components are tightly coupled to parent
- Coordinate events between children
- Shared styling context

### 3. Advanced/Stateful Components
Complex components managing internal state, lifecycle, or dynamic content.

**Examples:** `avgrd-tabcontrol`, `avgrd-canvas`

**Characteristics:**
- Internal state management with `@state()` decorator
- Dynamic child discovery via slot APIs
- Complex event lifecycles (add, change, close, etc.)
- May require cleanup in `disconnectedCallback`

---

## Component Structure

### File Organization
```
src/components/[component-name]/
├── avgrd-[component-name].ts       # Main component
├── avgrd-[sub-component].ts        # Sub-components (if composition)
├── avgrd-[component-name].stories.ts # Storybook stories (REQUIRED)
├── index.ts                        # Barrel exports
└── types.ts                        # Component-specific types (if needed)
```

### Component Template

```typescript
import { html, css, CSSResultGroup } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';

@customElement('avgrd-component-name')
export class AvgrdComponentName extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      /* Use tokens for all values */
      .component {
        padding: var(--avgrd-spacing-sm);
        font-size: var(--avgrd-font-size-md);
        color: var(--avgrd-color-text-primary);
        background: var(--avgrd-color-surface);
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        transition: all var(--avgrd-transition-fast);
      }

      /* Dark mode: tokens handle this automatically via theme provider */

      /* Variants use modifier classes */
      .component--primary {
        background: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
      }

      /* Disabled state */
      :host([disabled]) .component {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `
  ];

  @property({ type: String, reflect: true })
  variant: 'default' | 'primary' = 'default';

  @property({ type: Boolean, reflect: true })
  override disabled = false;

  private handleClick(): void {
    if (this.disabled) return;
    this.emit('avgrd-click');
  }

  override render() {
    return html`
      <div
        class="component ${this.variant !== 'default' ? `component--${this.variant}` : ''}"
        @click=${this.handleClick}
      >
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-component-name': AvgrdComponentName;
  }
}
```

---

## Design Tokens

**Always use tokens. Never hardcode values.**

### Colors
```css
/* Backgrounds */
var(--avgrd-color-background)    /* Page background */
var(--avgrd-color-surface)       /* Component surface */
var(--avgrd-color-primary)       /* Primary action */
var(--avgrd-color-primary-hover) /* Primary hover */
var(--avgrd-color-primary-active)/* Primary active */

/* Text */
var(--avgrd-color-text-primary)    /* Main text */
var(--avgrd-color-text-secondary)  /* Secondary text */
var(--avgrd-color-text-disabled)   /* Disabled text */
var(--avgrd-color-text-on-primary) /* Text on primary bg */

/* Borders */
var(--avgrd-color-border)       /* Default border */
var(--avgrd-color-border-focus) /* Focus ring */

/* States */
var(--avgrd-color-success)
var(--avgrd-color-warning)
var(--avgrd-color-error)
var(--avgrd-color-info)

/* Disabled */
var(--avgrd-color-disabled)
var(--avgrd-color-disabled-border)
```

### Spacing
```css
var(--avgrd-spacing-xs)   /* 4px  - tight */
var(--avgrd-spacing-sm)   /* 8px  - small */
var(--avgrd-spacing-md)   /* 12px - medium */
var(--avgrd-spacing-lg)   /* 16px - large */
var(--avgrd-spacing-xl)   /* 24px - extra large */
var(--avgrd-spacing-xxl)  /* 32px - section spacing */
```

### Typography
```css
var(--avgrd-font-family)
var(--avgrd-font-size-xs)  /* 12px */
var(--avgrd-font-size-sm)  /* 13px */
var(--avgrd-font-size-md)  /* 14px */
var(--avgrd-font-size-lg)  /* 16px */
var(--avgrd-font-size-xl)  /* 20px */
var(--avgrd-font-weight-regular)  /* 400 */
var(--avgrd-font-weight-semibold) /* 600 */
var(--avgrd-font-weight-bold)     /* 700 */
```

### Other
```css
var(--avgrd-radius-sm)    /* 2px */
var(--avgrd-radius-md)    /* 4px */
var(--avgrd-radius-lg)    /* 8px */
var(--avgrd-radius-full)  /* 9999px */
var(--avgrd-shadow-sm)
var(--avgrd-shadow-md)
var(--avgrd-transition-fast)   /* 150ms */
var(--avgrd-transition-normal) /* 200ms */
```

---

## Dark Mode

Dark mode is handled automatically by the theme provider. Components just need to use tokens correctly.

**Key principle:** Never use hardcoded colors. When `<avgrd-theme-provider dark-mode>` is set, tokens are overridden:

| Token | Light Mode | Dark Mode |
|-------|------------|-----------|
| `--avgrd-color-background` | #FFFFFF | #1A1A1A |
| `--avgrd-color-surface` | #F5F5F5 | #2D2D2D |
| `--avgrd-color-border` | #E0E0E0 | #404040 |
| `--avgrd-color-text-primary` | #1A1A1A | #FFFFFF |
| `--avgrd-color-text-secondary` | #6E6E6E | #A0A0A0 |

**Testing dark mode:**
- Every story should be tested with dark mode in Storybook (use global toolbar)
- Ensure contrast ratios are accessible
- Check focus states remain visible

---

## Storybook Stories (REQUIRED)

Every component MUST have a `.stories.ts` file.

### Story Template

```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-component-name';

type Story = StoryObj;

const meta: Meta = {
  title: 'Components/ComponentName',  // Use 'Compositions/' for multi-part
  component: 'avgrd-component-name',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary'],
      description: 'Visual variant of the component',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the component',
    },
  },
  args: {
    variant: 'default',
    disabled: false,
  },
  parameters: {
    layout: 'centered',  // or 'fullscreen' for layouts
  },
};

export default meta;

export const Default: Story = {
  render: (args) => html`
    <avgrd-component-name
      variant=${args.variant}
      ?disabled=${args.disabled}
    >
      Content
    </avgrd-component-name>
  `,
};

export const Primary: Story = {
  args: { variant: 'primary' },
  render: (args) => html`
    <avgrd-component-name variant=${args.variant}>
      Primary Variant
    </avgrd-component-name>
  `,
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => html`
    <avgrd-component-name ?disabled=${args.disabled}>
      Disabled State
    </avgrd-component-name>
  `,
};

// Show all variants together
export const AllVariants: Story = {
  render: () => html`
    <div style="display: flex; gap: 16px; flex-wrap: wrap;">
      <avgrd-component-name variant="default">Default</avgrd-component-name>
      <avgrd-component-name variant="primary">Primary</avgrd-component-name>
      <avgrd-component-name disabled>Disabled</avgrd-component-name>
    </div>
  `,
};
```

### Story Organization
- `Components/` - Basic single-purpose components
- `Compositions/` - Multi-part component groups
- `Layouts/` - Page-level compositions (if applicable)

---

## Event System

Use the inherited `emit()` method for all custom events.

### Naming Convention
```
avgrd-[action]
```

**Examples:**
- `avgrd-click` - Button clicked
- `avgrd-change` - Value changed
- `avgrd-select` - Item selected
- `avgrd-close` - Component closed
- `avgrd-tab-change` - Tab switched (prefixed for clarity)

### Event Pattern
```typescript
// Simple event
this.emit('avgrd-click');

// Event with detail
this.emit('avgrd-change', {
  value: this.value,
  checked: this.checked
});

// Non-bubbling event
this.emit('avgrd-internal', { data }, { bubbles: false });
```

---

## Accessibility Checklist

- [ ] Focus visible (use `--avgrd-color-border-focus`)
- [ ] Keyboard navigation (Enter, Space, Arrow keys where appropriate)
- [ ] Proper disabled state (`cursor: not-allowed`, reduced opacity)
- [ ] Semantic HTML underneath custom styling
- [ ] ARIA attributes when needed
- [ ] Sufficient color contrast (test in dark mode too)

### Focus Style Pattern
```css
:host(:focus-visible) .component,
.component:focus-visible {
  outline: 2px solid var(--avgrd-color-border-focus);
  outline-offset: 2px;
}
```

---

## Properties & Attributes

### Property Decorators
```typescript
// Basic property
@property({ type: String })
label = '';

// Reflected to attribute (for CSS selectors)
@property({ type: Boolean, reflect: true })
disabled = false;

// Custom attribute name
@property({ type: Boolean, reflect: true, attribute: 'dark-mode' })
darkMode = false;

// Internal state (not exposed as attribute)
@state()
private isOpen = false;
```

### Common Properties
Every component should consider:
- `disabled` - Enables/disables the component
- `name` - Identifier for the component (inherited from AvgrdElement)

---

## CSS Patterns

### Variant Classes (BEM-inspired)
```css
.button { }
.button--primary { }
.button--flat { }
.button--small { }
```

### State Selectors
```css
:host([disabled]) .button { }
:host([active]) .item { }
:host(:hover) .surface { }
:host(:focus-visible) .input { }
```

### Slot Styling
```css
::slotted(*) {
  /* Style slotted content */
}
::slotted([slot="icon"]) {
  /* Style specific slot */
}
```

---

## Export Checklist

When adding a new component:

1. Create component files in `src/components/[name]/`
2. Create `index.ts` barrel export in the component folder
3. Add export to `src/components/index.ts`
4. Create stories file
5. Test in Storybook (all variants, dark mode)

### Export Pattern in `src/components/index.ts`
```typescript
// Group by category with comments
// Basic controls
export { AvgrdButton } from './button/avgrd-button';

// Compositions
export { AvgrdNavbar } from './navbar/avgrd-navbar';
export { AvgrdNavbarItem } from './navbar/avgrd-navbar-item';
```

---

## Quick Reference

| Aspect | Guideline |
|--------|-----------|
| Base class | Extend `AvgrdElement` |
| Naming | `avgrd-[component-name]` |
| Styling | Tokens only, no hardcoded values |
| Dark mode | Automatic via tokens |
| Events | Prefix with `avgrd-` |
| Stories | Required for every component |
| Focus | Always visible, use focus token |
| Disabled | Reflect attribute, reduce opacity |
