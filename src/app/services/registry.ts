import { Injectable, Type } from '@angular/core';

export type ToolId = string;

export interface ToolDefinition {
  id: ToolId;
  title: string;
  componentKey: string;      // matches your dockview component mapping key
  defaultParams?: any;       // keep small
}

@Injectable({ providedIn: 'root' })
export class ToolRegistry {
  private tools = new Map<ToolId, ToolDefinition>([
    ['hello', { id: 'hello', title: 'Hello', componentKey: 'hello' }],
    ['boolean', { id: 'boolean', title: 'Boolean', componentKey: 'boolean' }],
  ]);

  list(): ToolDefinition[] {
    return [...this.tools.values()];
  }

  get(id: ToolId): ToolDefinition | undefined {
    return this.tools.get(id);
  }
}