import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './avgrd-canvas';
import type { CanvasState } from './types';

const meta: Meta = {
  title: 'Canvas/AvgrdCanvas',
  component: 'avgrd-canvas',
  tags: ['autodocs'],
  argTypes: {
    width: {
      control: { type: 'number' },
      description: 'Canvas width in pixels',
    },
    height: {
      control: { type: 'number' },
      description: 'Canvas height in pixels',
    },
    backgroundColor: {
      control: { type: 'color' },
      description: 'Canvas background color',
    },
    showToolbar: {
      control: { type: 'boolean' },
      description: 'Show the drawing toolbar',
    },
  },
  args: {
    width: 800,
    height: 500,
    backgroundColor: '#ffffff',
    showToolbar: true,
  },
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <avgrd-canvas
      width=${args.width}
      height=${args.height}
      background-color=${args.backgroundColor}
      ?show-toolbar=${args.showToolbar}
    ></avgrd-canvas>
  `,
};

export const WithInitialShapes: Story = {
  render: () => {
    const initCanvas = (e: Event) => {
      const canvas = e.target as any;

      // Add some initial shapes
      canvas.addRect({
        left: 50,
        top: 50,
        width: 150,
        height: 100,
        fill: '#0078D4',
        stroke: '#005A9E',
        strokeWidth: 2,
      });

      canvas.addCircle({
        left: 300,
        top: 100,
        radius: 50,
        fill: '#107C10',
        stroke: '#0B5B0B',
        strokeWidth: 2,
      });

      canvas.addText({
        left: 450,
        top: 80,
        text: 'Hello Canvas!',
        fontSize: 24,
        fill: '#1A1A1A',
      });

      canvas.addArrow({
        points: [200, 100, 280, 100],
        stroke: '#D13438',
        strokeWidth: 2,
      });
    };

    return html`
      <avgrd-canvas
        width="700"
        height="300"
        @firstUpdated=${initCanvas}
      ></avgrd-canvas>
      <p style="margin-top: 8px; color: var(--avgrd-color-text-secondary); font-size: 14px;">
        Click and drag shapes to move them. Use the toolbar to add new shapes.
      </p>
    `;
  },
};

export const NoToolbar: Story = {
  render: () => html`
    <avgrd-canvas
      width="600"
      height="400"
      .showToolbar=${false}
    ></avgrd-canvas>
    <p style="margin-top: 8px; color: var(--avgrd-color-text-secondary); font-size: 14px;">
      Canvas without toolbar - control programmatically via JavaScript.
    </p>
  `,
};

export const JSONSerializationDemo: Story = {
  render: () => {
    let canvas: any;
    let jsonOutput: HTMLTextAreaElement;

    const handleCanvasReady = (e: Event) => {
      canvas = e.target;

      // Add some shapes
      canvas.addRect({ left: 50, top: 50, width: 100, height: 60, fill: '#0078D4' });
      canvas.addCircle({ left: 200, top: 80, radius: 30, fill: '#107C10' });
      canvas.addText({ left: 280, top: 60, text: 'Diagram', fontSize: 18 });
    };

    const exportJSON = () => {
      if (!canvas || !jsonOutput) return;
      const state = canvas.toJSON();
      jsonOutput.value = JSON.stringify(state, null, 2);
    };

    const importJSON = () => {
      if (!canvas || !jsonOutput) return;
      try {
        const state = JSON.parse(jsonOutput.value);
        canvas.loadFromJSON(state);
      } catch (err) {
        alert('Invalid JSON');
      }
    };

    const clearCanvas = () => {
      if (!canvas) return;
      canvas.clear();
    };

    return html`
      <div style="display: flex; gap: 16px;">
        <div>
          <avgrd-canvas
            id="json-demo-canvas"
            width="500"
            height="350"
            @firstUpdated=${handleCanvasReady}
          ></avgrd-canvas>
          <div style="margin-top: 8px; display: flex; gap: 8px;">
            <button @click=${exportJSON}>Export JSON</button>
            <button @click=${importJSON}>Import JSON</button>
            <button @click=${clearCanvas}>Clear</button>
          </div>
        </div>
        <div style="flex: 1;">
          <label style="display: block; margin-bottom: 4px; font-weight: 600;">Canvas State (JSON)</label>
          <textarea
            id="json-output"
            style="width: 100%; height: 350px; font-family: monospace; font-size: 12px;"
            @focus=${(e: Event) => { jsonOutput = e.target as HTMLTextAreaElement; }}
          ></textarea>
        </div>
      </div>
    `;
  },
};

export const DiagramExample: Story = {
  render: () => {
    const initDiagram = (e: Event) => {
      const canvas = e.target as any;

      // Box 1 - Start
      canvas.addRect({
        id: 'start',
        left: 50,
        top: 150,
        width: 100,
        height: 50,
        fill: '#0078D4',
        rx: 25,
        ry: 25,
      });
      canvas.addText({ left: 75, top: 165, text: 'Start', fill: '#FFFFFF', fontSize: 14 });

      // Arrow 1
      canvas.addArrow({ points: [150, 175, 200, 175], stroke: '#1A1A1A' });

      // Box 2 - Process
      canvas.addRect({
        id: 'process',
        left: 200,
        top: 150,
        width: 120,
        height: 50,
        fill: '#F3F3F3',
        stroke: '#D1D1D1',
      });
      canvas.addText({ left: 225, top: 165, text: 'Process', fontSize: 14 });

      // Arrow 2
      canvas.addArrow({ points: [320, 175, 370, 175], stroke: '#1A1A1A' });

      // Box 3 - Decision
      canvas.addRect({
        id: 'decision',
        left: 370,
        top: 140,
        width: 80,
        height: 70,
        fill: '#FFF4CE',
        stroke: '#FF8C00',
        angle: 45,
      });
      canvas.addText({ left: 385, top: 165, text: 'OK?', fontSize: 14 });

      // Arrow 3 - Yes
      canvas.addArrow({ points: [450, 175, 500, 175], stroke: '#107C10' });
      canvas.addText({ left: 460, top: 155, text: 'Yes', fontSize: 12, fill: '#107C10' });

      // Box 4 - End
      canvas.addRect({
        id: 'end',
        left: 500,
        top: 150,
        width: 100,
        height: 50,
        fill: '#107C10',
        rx: 25,
        ry: 25,
      });
      canvas.addText({ left: 530, top: 165, text: 'End', fill: '#FFFFFF', fontSize: 14 });
    };

    return html`
      <avgrd-canvas
        width="650"
        height="350"
        background-color="#FAFAFA"
        @firstUpdated=${initDiagram}
      ></avgrd-canvas>
      <p style="margin-top: 8px; color: var(--avgrd-color-text-secondary); font-size: 14px;">
        A simple flowchart diagram. All shapes are selectable and movable.
      </p>
    `;
  },
};

export const EventHandling: Story = {
  render: () => {
    const logEvent = (name: string) => (e: CustomEvent) => {
      console.log(`${name}:`, e.detail);
      const log = document.getElementById('event-log');
      if (log) {
        const entry = document.createElement('div');
        entry.textContent = `${name}: ${JSON.stringify(e.detail)}`;
        log.prepend(entry);
        // Keep only last 10 entries
        while (log.children.length > 10) {
          log.removeChild(log.lastChild!);
        }
      }
    };

    return html`
      <avgrd-canvas
        width="600"
        height="300"
        @avgrd-selection-change=${logEvent('selection-change')}
        @avgrd-item-change=${logEvent('item-change')}
        @avgrd-item-added=${logEvent('item-added')}
        @avgrd-item-removed=${logEvent('item-removed')}
        @avgrd-context-menu=${logEvent('context-menu')}
      ></avgrd-canvas>
      <div style="margin-top: 16px;">
        <strong>Event Log:</strong>
        <div id="event-log" style="
          font-family: monospace;
          font-size: 12px;
          background: #f5f5f5;
          padding: 8px;
          max-height: 150px;
          overflow-y: auto;
          border: 1px solid #ddd;
        "></div>
      </div>
    `;
  },
};
