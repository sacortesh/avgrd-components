import { html, css, CSSResultGroup, PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { AvgrdElement } from '../base/avgrd-element';
import { Canvas, FabricObject, Rect, Circle, FabricText, FabricImage, Line, Group, Polygon, util } from 'fabric';
import type {
  CanvasState,
  CanvasItem,
  CanvasRect,
  CanvasCircle,
  CanvasImage,
  CanvasText,
  CanvasArrow,
  CanvasLine,
  SelectionEventDetail,
  ItemChangeEventDetail,
  ContextMenuEventDetail,
} from './types';

// Extend FabricObject to include custom id
declare module 'fabric' {
  interface FabricObject {
    customId?: string;
    customType?: string;
    metadata?: Record<string, unknown>;
  }
}

/**
 * Canvas component for drawing and editing items.
 * Built on Fabric.js for full editing capabilities and JSON serialization.
 *
 * @element avgrd-canvas
 *
 * @fires avgrd-selection-change - Fired when selection changes
 * @fires avgrd-item-change - Fired when an item is modified
 * @fires avgrd-context-menu - Fired on right-click for custom context menus
 * @fires avgrd-item-added - Fired when an item is added
 * @fires avgrd-item-removed - Fired when an item is removed
 *
 * @csspart container - The canvas container
 *
 * @example
 * ```html
 * <avgrd-canvas width="800" height="600"></avgrd-canvas>
 * ```
 */
@customElement('avgrd-canvas')
export class AvgrdCanvas extends AvgrdElement {
  static override styles: CSSResultGroup = [
    AvgrdElement.styles,
    css`
      :host {
        display: block;
      }

      .canvas-container {
        position: relative;
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        overflow: hidden;
        background-color: var(--avgrd-color-surface);
      }

      .canvas-container canvas {
        display: block;
      }

      .toolbar {
        display: flex;
        gap: var(--avgrd-spacing-xs);
        padding: var(--avgrd-spacing-sm);
        background-color: var(--avgrd-color-background);
        border-bottom: 1px solid var(--avgrd-color-border);
      }

      .toolbar button {
        padding: var(--avgrd-spacing-xs) var(--avgrd-spacing-sm);
        font-size: var(--avgrd-font-size-sm);
        font-family: var(--avgrd-font-family);
        background: var(--avgrd-color-surface);
        border: 1px solid var(--avgrd-color-border);
        border-radius: var(--avgrd-radius-sm);
        cursor: pointer;
      }

      .toolbar button:hover {
        background: #e5e5e5;
      }

      .toolbar button.active {
        background: var(--avgrd-color-primary);
        color: var(--avgrd-color-text-on-primary);
        border-color: var(--avgrd-color-primary);
      }
    `,
  ];

  /**
   * Canvas width in pixels
   */
  @property({ type: Number })
  width = 800;

  /**
   * Canvas height in pixels
   */
  @property({ type: Number })
  height = 600;

  /**
   * Background color
   */
  @property({ type: String, attribute: 'background-color' })
  backgroundColor = '#ffffff';

  /**
   * Show the toolbar
   */
  @property({ type: Boolean, attribute: 'show-toolbar' })
  showToolbar = true;

  /**
   * Enable grid snapping
   */
  @property({ type: Boolean, attribute: 'snap-to-grid' })
  snapToGrid = false;

  /**
   * Grid size for snapping
   */
  @property({ type: Number, attribute: 'grid-size' })
  gridSize = 20;

  /**
   * Current drawing mode
   */
  @state()
  private drawingMode: 'select' | 'rect' | 'circle' | 'text' | 'arrow' | 'line' = 'select';

  @query('.canvas-element')
  private canvasElement!: HTMLCanvasElement;

  private fabricCanvas: Canvas | null = null;
  private itemCounter = 0;

  override firstUpdated(_changedProperties: PropertyValues): void {
    super.firstUpdated(_changedProperties);
    this.initCanvas();
  }

  override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (changedProperties.has('width') || changedProperties.has('height')) {
      this.resizeCanvas();
    }

    if (changedProperties.has('backgroundColor') && this.fabricCanvas) {
      this.fabricCanvas.backgroundColor = this.backgroundColor;
      this.fabricCanvas.renderAll();
    }
  }

  private initCanvas(): void {
    if (!this.canvasElement) return;

    this.fabricCanvas = new Canvas(this.canvasElement, {
      width: this.width,
      height: this.height,
      backgroundColor: this.backgroundColor,
      selection: true,
      preserveObjectStacking: true,
    });

    // Event listeners
    this.fabricCanvas.on('selection:created', (e) => this.handleSelectionChange(e));
    this.fabricCanvas.on('selection:updated', (e) => this.handleSelectionChange(e));
    this.fabricCanvas.on('selection:cleared', (e) => this.handleSelectionChange(e));
    this.fabricCanvas.on('object:modified', (e) => this.handleObjectModified(e));
    this.fabricCanvas.on('mouse:down', (e) => this.handleMouseDown(e));
    this.fabricCanvas.on('mouse:up', (e) => this.handleMouseUp(e));

    // Context menu
    this.canvasElement.addEventListener('contextmenu', (e) => this.handleContextMenu(e));
  }

  private resizeCanvas(): void {
    if (!this.fabricCanvas) return;
    this.fabricCanvas.setDimensions({ width: this.width, height: this.height });
    this.fabricCanvas.renderAll();
  }

  private generateId(): string {
    return `item_${Date.now()}_${++this.itemCounter}`;
  }

  private handleSelectionChange(e: any): void {
    const selected = e.selected?.map((obj: FabricObject) => obj.customId).filter(Boolean) || [];
    const deselected = e.deselected?.map((obj: FabricObject) => obj.customId).filter(Boolean) || [];

    this.emit<SelectionEventDetail>('avgrd-selection-change', { selected, deselected });
  }

  private handleObjectModified(e: any): void {
    const obj = e.target;
    if (!obj?.customId) return;

    const item = this.fabricObjectToItem(obj);
    if (item) {
      this.emit<ItemChangeEventDetail>('avgrd-item-change', {
        id: obj.customId,
        type: 'modify',
        item,
      });
    }
  }

  private isDrawingStart = false;
  private drawingStartPoint: { x: number; y: number } | null = null;

  private handleMouseDown(e: any): void {
    if (this.drawingMode === 'select' || !e.pointer) return;

    this.isDrawingStart = true;
    this.drawingStartPoint = { x: e.pointer.x, y: e.pointer.y };
  }

  private handleMouseUp(e: any): void {
    if (!this.isDrawingStart || !this.drawingStartPoint || !e.pointer) {
      this.isDrawingStart = false;
      return;
    }

    const start = this.drawingStartPoint;
    const end = { x: e.pointer.x, y: e.pointer.y };

    // Minimum size check
    const minSize = 10;
    const width = Math.abs(end.x - start.x);
    const height = Math.abs(end.y - start.y);

    if (width < minSize && height < minSize && this.drawingMode !== 'text') {
      // Single click - create default sized shape
      this.createShapeAtPoint(start.x, start.y);
    } else {
      // Drag - create shape with size
      this.createShapeFromDrag(start, end);
    }

    this.isDrawingStart = false;
    this.drawingStartPoint = null;
    this.setDrawingMode('select');
  }

  private createShapeAtPoint(x: number, y: number): void {
    switch (this.drawingMode) {
      case 'rect':
        this.addRect({ left: x - 50, top: y - 30, width: 100, height: 60 });
        break;
      case 'circle':
        this.addCircle({ left: x, top: y, radius: 40 });
        break;
      case 'text':
        this.addText({ left: x, top: y, text: 'Text' });
        break;
      case 'arrow':
        this.addArrow({ left: 0, top: 0, points: [x, y, x + 100, y] });
        break;
      case 'line':
        this.addLine({ left: 0, top: 0, points: [x, y, x + 100, y] });
        break;
    }
  }

  private createShapeFromDrag(start: { x: number; y: number }, end: { x: number; y: number }): void {
    const left = Math.min(start.x, end.x);
    const top = Math.min(start.y, end.y);
    const width = Math.abs(end.x - start.x);
    const height = Math.abs(end.y - start.y);

    switch (this.drawingMode) {
      case 'rect':
        this.addRect({ left, top, width, height });
        break;
      case 'circle':
        this.addCircle({ left: left + width / 2, top: top + height / 2, radius: Math.min(width, height) / 2 });
        break;
      case 'text':
        this.addText({ left, top, text: 'Text' });
        break;
      case 'arrow':
        this.addArrow({ left: 0, top: 0, points: [start.x, start.y, end.x, end.y] });
        break;
      case 'line':
        this.addLine({ left: 0, top: 0, points: [start.x, start.y, end.x, end.y] });
        break;
    }
  }

  private handleContextMenu(e: MouseEvent): void {
    e.preventDefault();

    if (!this.fabricCanvas) return;

    const pointer = this.fabricCanvas.getScenePoint(e);
    const target = this.fabricCanvas.findTarget(e);

    const items = this.fabricCanvas.getActiveObjects().map((obj) => obj.customId).filter(Boolean) as string[];

    this.emit<ContextMenuEventDetail>('avgrd-context-menu', {
      itemId: target?.customId || null,
      x: e.clientX,
      y: e.clientY,
      items,
    });
  }

  /**
   * Set the current drawing mode
   */
  public setDrawingMode(mode: 'select' | 'rect' | 'circle' | 'text' | 'arrow' | 'line'): void {
    this.drawingMode = mode;

    if (this.fabricCanvas) {
      this.fabricCanvas.isDrawingMode = false;
      this.fabricCanvas.selection = mode === 'select';
    }
  }

  /**
   * Add a rectangle
   */
  public addRect(options: Partial<CanvasRect>): string {
    if (!this.fabricCanvas) return '';

    const id = options.id || this.generateId();

    const rect = new Rect({
      left: options.left || 100,
      top: options.top || 100,
      width: options.width || 100,
      height: options.height || 60,
      fill: options.fill || 'var(--avgrd-color-primary)',
      stroke: options.stroke || 'var(--avgrd-color-border)',
      strokeWidth: options.strokeWidth || 1,
      rx: options.rx || 0,
      ry: options.ry || 0,
      angle: options.angle || 0,
    });

    rect.customId = id;
    rect.customType = 'rect';
    rect.metadata = options.metadata;

    this.fabricCanvas.add(rect);
    this.fabricCanvas.renderAll();

    this.emit('avgrd-item-added', { id, type: 'rect' });
    return id;
  }

  /**
   * Add a circle
   */
  public addCircle(options: Partial<CanvasCircle>): string {
    if (!this.fabricCanvas) return '';

    const id = options.id || this.generateId();

    const circle = new Circle({
      left: options.left || 100,
      top: options.top || 100,
      radius: options.radius || 40,
      fill: options.fill || 'var(--avgrd-color-primary)',
      stroke: options.stroke || 'var(--avgrd-color-border)',
      strokeWidth: options.strokeWidth || 1,
      angle: options.angle || 0,
    });

    circle.customId = id;
    circle.customType = 'circle';
    circle.metadata = options.metadata;

    this.fabricCanvas.add(circle);
    this.fabricCanvas.renderAll();

    this.emit('avgrd-item-added', { id, type: 'circle' });
    return id;
  }

  /**
   * Add text
   */
  public addText(options: Partial<CanvasText>): string {
    if (!this.fabricCanvas) return '';

    const id = options.id || this.generateId();

    const text = new FabricText(options.text || 'Text', {
      left: options.left || 100,
      top: options.top || 100,
      fontSize: options.fontSize || 16,
      fontFamily: options.fontFamily || 'PT Sans, sans-serif',
      fill: options.fill || 'var(--avgrd-color-text-primary)',
      angle: options.angle || 0,
    });

    text.customId = id;
    text.customType = 'text';
    text.metadata = options.metadata;

    this.fabricCanvas.add(text);
    this.fabricCanvas.renderAll();

    this.emit('avgrd-item-added', { id, type: 'text' });
    return id;
  }

  /**
   * Add an image
   */
  public async addImage(options: Partial<CanvasImage>): Promise<string> {
    if (!this.fabricCanvas || !options.src) return '';

    const id = options.id || this.generateId();

    try {
      const img = await FabricImage.fromURL(options.src);

      img.set({
        left: options.left || 100,
        top: options.top || 100,
        angle: options.angle || 0,
      });

      if (options.width) img.scaleToWidth(options.width);
      if (options.height) img.scaleToHeight(options.height);

      img.customId = id;
      img.customType = 'image';
      img.metadata = options.metadata;

      this.fabricCanvas.add(img);
      this.fabricCanvas.renderAll();

      this.emit('avgrd-item-added', { id, type: 'image' });
      return id;
    } catch (error) {
      console.error('Failed to load image:', error);
      return '';
    }
  }

  /**
   * Add an arrow
   */
  public addArrow(options: Partial<CanvasArrow>): string {
    if (!this.fabricCanvas) return '';

    const id = options.id || this.generateId();
    const points = options.points || [0, 0, 100, 0];
    const [x1, y1, x2, y2] = points;
    const headSize = options.headSize || 10;

    // Calculate arrow head
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const headAngle = Math.PI / 6;

    const headPoints = [
      x2, y2,
      x2 - headSize * Math.cos(angle - headAngle), y2 - headSize * Math.sin(angle - headAngle),
      x2 - headSize * Math.cos(angle + headAngle), y2 - headSize * Math.sin(angle + headAngle),
    ];

    const line = new Line([x1, y1, x2, y2], {
      stroke: options.stroke || 'var(--avgrd-color-text-primary)',
      strokeWidth: options.strokeWidth || 2,
    });

    const head = new Polygon(
      [
        { x: headPoints[0], y: headPoints[1] },
        { x: headPoints[2], y: headPoints[3] },
        { x: headPoints[4], y: headPoints[5] },
      ],
      {
        fill: options.stroke || 'var(--avgrd-color-text-primary)',
        stroke: options.stroke || 'var(--avgrd-color-text-primary)',
        strokeWidth: 1,
      }
    );

    const arrow = new Group([line, head], {
      left: options.left || 0,
      top: options.top || 0,
    });

    arrow.customId = id;
    arrow.customType = 'arrow';
    arrow.metadata = options.metadata;

    this.fabricCanvas.add(arrow);
    this.fabricCanvas.renderAll();

    this.emit('avgrd-item-added', { id, type: 'arrow' });
    return id;
  }

  /**
   * Add a line
   */
  public addLine(options: Partial<CanvasLine>): string {
    if (!this.fabricCanvas) return '';

    const id = options.id || this.generateId();
    const points = options.points || [0, 0, 100, 0];

    const line = new Line(points, {
      left: options.left || 0,
      top: options.top || 0,
      stroke: options.stroke || 'var(--avgrd-color-text-primary)',
      strokeWidth: options.strokeWidth || 2,
    });

    line.customId = id;
    line.customType = 'line';
    line.metadata = options.metadata;

    this.fabricCanvas.add(line);
    this.fabricCanvas.renderAll();

    this.emit('avgrd-item-added', { id, type: 'line' });
    return id;
  }

  /**
   * Remove an item by ID
   */
  public removeItem(id: string): boolean {
    if (!this.fabricCanvas) return false;

    const obj = this.fabricCanvas.getObjects().find((o) => o.customId === id);
    if (obj) {
      this.fabricCanvas.remove(obj);
      this.fabricCanvas.renderAll();
      this.emit('avgrd-item-removed', { id });
      return true;
    }
    return false;
  }

  /**
   * Remove selected items
   */
  public removeSelected(): void {
    if (!this.fabricCanvas) return;

    const selected = this.fabricCanvas.getActiveObjects();
    selected.forEach((obj) => {
      this.fabricCanvas!.remove(obj);
      if (obj.customId) {
        this.emit('avgrd-item-removed', { id: obj.customId });
      }
    });

    this.fabricCanvas.discardActiveObject();
    this.fabricCanvas.renderAll();
  }

  /**
   * Get an item by ID
   */
  public getItem(id: string): CanvasItem | null {
    if (!this.fabricCanvas) return null;

    const obj = this.fabricCanvas.getObjects().find((o) => o.customId === id);
    return obj ? this.fabricObjectToItem(obj) : null;
  }

  /**
   * Get all items
   */
  public getItems(): CanvasItem[] {
    if (!this.fabricCanvas) return [];

    return this.fabricCanvas
      .getObjects()
      .filter((obj) => obj.customId)
      .map((obj) => this.fabricObjectToItem(obj))
      .filter((item): item is CanvasItem => item !== null);
  }

  /**
   * Select an item by ID
   */
  public selectItem(id: string): void {
    if (!this.fabricCanvas) return;

    const obj = this.fabricCanvas.getObjects().find((o) => o.customId === id);
    if (obj) {
      this.fabricCanvas.setActiveObject(obj);
      this.fabricCanvas.renderAll();
    }
  }

  /**
   * Clear selection
   */
  public clearSelection(): void {
    if (!this.fabricCanvas) return;
    this.fabricCanvas.discardActiveObject();
    this.fabricCanvas.renderAll();
  }

  /**
   * Clear all items
   */
  public clear(): void {
    if (!this.fabricCanvas) return;
    this.fabricCanvas.clear();
    this.fabricCanvas.backgroundColor = this.backgroundColor;
    this.fabricCanvas.renderAll();
  }

  /**
   * Export canvas state to JSON
   */
  public toJSON(): CanvasState {
    return {
      version: '1.0',
      width: this.width,
      height: this.height,
      backgroundColor: this.backgroundColor,
      items: this.getItems(),
    };
  }

  /**
   * Load canvas state from JSON
   */
  public loadFromJSON(state: CanvasState): void {
    this.clear();

    if (state.width) this.width = state.width;
    if (state.height) this.height = state.height;
    if (state.backgroundColor) this.backgroundColor = state.backgroundColor;

    state.items.forEach((item) => {
      switch (item.type) {
        case 'rect':
          this.addRect(item);
          break;
        case 'circle':
          this.addCircle(item);
          break;
        case 'text':
          this.addText(item);
          break;
        case 'image':
          this.addImage(item as CanvasImage);
          break;
        case 'arrow':
          this.addArrow(item);
          break;
        case 'line':
          this.addLine(item);
          break;
      }
    });
  }

  private fabricObjectToItem(obj: FabricObject): CanvasItem | null {
    const base = {
      id: obj.customId || '',
      left: obj.left || 0,
      top: obj.top || 0,
      angle: obj.angle,
      scaleX: obj.scaleX,
      scaleY: obj.scaleY,
      opacity: obj.opacity,
      metadata: obj.metadata,
    };

    switch (obj.customType) {
      case 'rect':
        return {
          ...base,
          type: 'rect',
          width: (obj as Rect).width || 0,
          height: (obj as Rect).height || 0,
          fill: (obj as Rect).fill as string,
          stroke: (obj as Rect).stroke as string,
          strokeWidth: (obj as Rect).strokeWidth,
        } as CanvasRect;

      case 'circle':
        return {
          ...base,
          type: 'circle',
          radius: (obj as Circle).radius || 0,
          fill: (obj as Circle).fill as string,
          stroke: (obj as Circle).stroke as string,
          strokeWidth: (obj as Circle).strokeWidth,
        } as CanvasCircle;

      case 'text':
        return {
          ...base,
          type: 'text',
          text: (obj as FabricText).text || '',
          fontSize: (obj as FabricText).fontSize,
          fontFamily: (obj as FabricText).fontFamily,
          fill: (obj as FabricText).fill as string,
        } as CanvasText;

      case 'line':
        const line = obj as Line;
        return {
          ...base,
          type: 'line',
          points: [line.x1 || 0, line.y1 || 0, line.x2 || 0, line.y2 || 0],
          stroke: line.stroke as string,
          strokeWidth: line.strokeWidth,
        } as CanvasLine;

      case 'arrow':
        return {
          ...base,
          type: 'arrow',
          points: [0, 0, 100, 0], // Would need to extract from group
          stroke: 'var(--avgrd-color-text-primary)',
          strokeWidth: 2,
        } as CanvasArrow;

      default:
        return null;
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.fabricCanvas) {
      this.fabricCanvas.dispose();
      this.fabricCanvas = null;
    }
  }

  private renderToolbar() {
    if (!this.showToolbar) return '';

    return html`
      <div class="toolbar">
        <button
          class=${this.drawingMode === 'select' ? 'active' : ''}
          @click=${() => this.setDrawingMode('select')}
        >
          Select
        </button>
        <button
          class=${this.drawingMode === 'rect' ? 'active' : ''}
          @click=${() => this.setDrawingMode('rect')}
        >
          Rectangle
        </button>
        <button
          class=${this.drawingMode === 'circle' ? 'active' : ''}
          @click=${() => this.setDrawingMode('circle')}
        >
          Circle
        </button>
        <button
          class=${this.drawingMode === 'text' ? 'active' : ''}
          @click=${() => this.setDrawingMode('text')}
        >
          Text
        </button>
        <button
          class=${this.drawingMode === 'arrow' ? 'active' : ''}
          @click=${() => this.setDrawingMode('arrow')}
        >
          Arrow
        </button>
        <button
          class=${this.drawingMode === 'line' ? 'active' : ''}
          @click=${() => this.setDrawingMode('line')}
        >
          Line
        </button>
        <button @click=${() => this.removeSelected()}>Delete</button>
      </div>
    `;
  }

  protected override render() {
    return html`
      <div class="canvas-container" part="container">
        ${this.renderToolbar()}
        <canvas class="canvas-element"></canvas>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'avgrd-canvas': AvgrdCanvas;
  }
}
