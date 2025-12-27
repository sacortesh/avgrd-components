// AVGRD Layouts - Layout components for container management
// Inspired by WinForms docking and anchoring system

/**
 * Layout modes inspired by WinForms:
 *
 * - Dock: Similar to WinForms DockStyle (Top, Bottom, Left, Right, Fill)
 * - Anchor: Keeps component at fixed distance from container edges
 * - Flow: FlowLayoutPanel equivalent - auto-arranges children
 * - Table: TableLayoutPanel equivalent - grid-based layout
 * - Stack: Vertical or horizontal stacking
 */

// Layout containers (will be added as they're built)
// export { AvgrdDockPanel } from './dock-panel/avgrd-dock-panel';
// export { AvgrdFlowPanel } from './flow-panel/avgrd-flow-panel';
// export { AvgrdTablePanel } from './table-panel/avgrd-table-panel';
// export { AvgrdStackPanel } from './stack-panel/avgrd-stack-panel';
// export { AvgrdSplitContainer } from './split-container/avgrd-split-container';

/**
 * Dock positions matching WinForms DockStyle
 */
export type DockPosition = 'none' | 'top' | 'bottom' | 'left' | 'right' | 'fill';

/**
 * Anchor configuration matching WinForms Anchor property
 */
export interface AnchorConfig {
  top?: boolean;
  bottom?: boolean;
  left?: boolean;
  right?: boolean;
}

/**
 * Utility to convert dock position to CSS
 */
export function dockToCSS(dock: DockPosition): Record<string, string> {
  switch (dock) {
    case 'top':
      return { position: 'absolute', top: '0', left: '0', right: '0' };
    case 'bottom':
      return { position: 'absolute', bottom: '0', left: '0', right: '0' };
    case 'left':
      return { position: 'absolute', top: '0', bottom: '0', left: '0' };
    case 'right':
      return { position: 'absolute', top: '0', bottom: '0', right: '0' };
    case 'fill':
      return { position: 'absolute', top: '0', bottom: '0', left: '0', right: '0' };
    default:
      return {};
  }
}

/**
 * Utility to convert anchor config to CSS
 */
export function anchorToCSS(anchor: AnchorConfig, margin = '0'): Record<string, string> {
  const styles: Record<string, string> = { position: 'absolute' };

  if (anchor.top) styles.top = margin;
  if (anchor.bottom) styles.bottom = margin;
  if (anchor.left) styles.left = margin;
  if (anchor.right) styles.right = margin;

  return styles;
}
