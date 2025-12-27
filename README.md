# AVGRD Components

A WinForms-inspired design system built with [Lit](https://lit.dev/) Web Components.

[![npm version](https://img.shields.io/npm/v/avgrd-components.svg)](https://www.npmjs.com/package/avgrd-components)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

[Live Demo & Documentation](https://sacortesh.github.io/avgrd-components/)

## Features

- Flat, minimal aesthetic inspired by classic WinForms
- Built with modern Web Components (Lit)
- Full theming support with CSS custom properties
- Dark mode built-in
- TypeScript support
- Framework agnostic - works with React, Vue, Angular, or vanilla JS

## Installation

```bash
npm install avgrd-components
```

## Quick Start

```html
<!-- Wrap your app with the theme provider -->
<avgrd-theme-provider theme="default">
  <avgrd-button variant="primary">Click me</avgrd-button>
</avgrd-theme-provider>
```

```typescript
// Import components
import { AvgrdButton, AvgrdThemeProvider } from 'avgrd-components';

// Or import individual components
import 'avgrd-components/components/button/avgrd-button';
```

### Dark Mode

```html
<avgrd-theme-provider theme="default" dark-mode>
  <!-- Your app content -->
</avgrd-theme-provider>
```

### Available Themes

`default` (blue), `green`, `red`, `purple`, `orange`, `teal`

## Components

### Basic Controls
| Component | Tag | Description |
|-----------|-----|-------------|
| Button | `<avgrd-button>` | Standard button with variants |
| Textbox | `<avgrd-textbox>` | Text input field |
| Label | `<avgrd-label>` | Text label |
| Checkbox | `<avgrd-checkbox>` | Checkbox input |
| Radio | `<avgrd-radio>` | Radio button |
| RadioGroup | `<avgrd-radio-group>` | Radio button group |

### Container Controls
| Component | Tag | Description |
|-----------|-----|-------------|
| Panel | `<avgrd-panel>` | Container with border/padding options |
| Groupbox | `<avgrd-groupbox>` | Titled container group |

### Compositions
| Component | Tag | Description |
|-----------|-----|-------------|
| Navbar | `<avgrd-navbar>` | Navigation bar |
| NavbarItem | `<avgrd-navbar-item>` | Navigation item |
| ContextMenu | `<avgrd-context-menu>` | Right-click context menu |
| MenuItem | `<avgrd-menu-item>` | Menu item |
| Statusbar | `<avgrd-statusbar>` | Status bar |
| TabControl | `<avgrd-tabcontrol>` | Tabbed interface |

### Advanced
| Component | Tag | Description |
|-----------|-----|-------------|
| Canvas | `<avgrd-canvas>` | Drawing canvas (Fabric.js) |
| ThemeProvider | `<avgrd-theme-provider>` | Theme context provider |

## Development

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
# Clone the repository
git clone https://github.com/sacortesh/avgrd-components.git
cd avgrd-components

# Install dependencies
npm install

# Start Storybook development server
npm run storybook
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run storybook` | Start Storybook dev server |
| `npm run build` | Build the library |
| `npm run build-storybook` | Build static Storybook |
| `npm run dev` | Start Vite dev server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run deploy` | Bump version and publish |

### Creating New Components

See [PHILOSOPHY.md](./PHILOSOPHY.md) for component development guidelines.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

[MIT](./LICENSE) - Sergio Cortes
