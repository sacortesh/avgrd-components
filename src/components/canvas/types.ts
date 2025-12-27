/**
 * Canvas item types and interfaces
 */

export type CanvasItemType = 'rect' | 'circle' | 'image' | 'text' | 'arrow' | 'line' | 'group';

export interface CanvasItemBase {
  id: string;
  type: CanvasItemType;
  left: number;
  top: number;
  angle?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  selectable?: boolean;
  metadata?: Record<string, unknown>;
}

export interface CanvasRect extends CanvasItemBase {
  type: 'rect';
  width: number;
  height: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rx?: number;
  ry?: number;
}

export interface CanvasCircle extends CanvasItemBase {
  type: 'circle';
  radius: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

export interface CanvasImage extends CanvasItemBase {
  type: 'image';
  src: string;
  width?: number;
  height?: number;
}

export interface CanvasText extends CanvasItemBase {
  type: 'text';
  text: string;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  fontWeight?: string | number;
  textAlign?: 'left' | 'center' | 'right';
}

export interface CanvasArrow extends CanvasItemBase {
  type: 'arrow';
  points: [number, number, number, number]; // [x1, y1, x2, y2]
  stroke?: string;
  strokeWidth?: number;
  headSize?: number;
}

export interface CanvasLine extends CanvasItemBase {
  type: 'line';
  points: [number, number, number, number]; // [x1, y1, x2, y2]
  stroke?: string;
  strokeWidth?: number;
}

export type CanvasItem =
  | CanvasRect
  | CanvasCircle
  | CanvasImage
  | CanvasText
  | CanvasArrow
  | CanvasLine;

/**
 * Canvas state that can be serialized to JSON
 */
export interface CanvasState {
  version: string;
  width: number;
  height: number;
  backgroundColor?: string;
  items: CanvasItem[];
}

/**
 * Selection event detail
 */
export interface SelectionEventDetail {
  selected: string[];
  deselected: string[];
}

/**
 * Item change event detail
 */
export interface ItemChangeEventDetail {
  id: string;
  type: 'move' | 'scale' | 'rotate' | 'modify';
  item: CanvasItem;
}

/**
 * Context menu event detail
 */
export interface ContextMenuEventDetail {
  itemId: string | null;
  x: number;
  y: number;
  items: string[];
}
