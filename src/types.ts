/**
 * Common types used across AVGRD components
 */

/**
 * Size variants for components
 */
export type Size = 'sm' | 'md' | 'lg';

/**
 * Common event detail for component events
 */
export interface AvgrdEventDetail<T = unknown> {
  source: HTMLElement;
  value?: T;
}

/**
 * Property definition for the properties panel
 * Used for designer/properties tab integration
 */
export interface PropertyDefinition {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'select' | 'color';
  label: string;
  defaultValue?: unknown;
  options?: string[]; // For select type
  category?: string;
}

/**
 * Event definition for the events panel
 * Used for designer integration
 */
export interface EventDefinition {
  name: string;
  label: string;
  description?: string;
  isDefault?: boolean; // Double-click triggers this event
}

/**
 * Component metadata for designer integration
 */
export interface ComponentMeta {
  tagName: string;
  displayName: string;
  description?: string;
  icon?: string;
  category: 'basic' | 'container' | 'list' | 'menu' | 'dialog' | 'layout';
  properties: PropertyDefinition[];
  events: EventDefinition[];
}
