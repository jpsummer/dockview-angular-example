import { Component } from '@angular/core';
import { ToolDefinition, ToolId, ToolRegistry } from '../../services/registry';

const MIME_TOOL = 'application/x-dockview-tool';

@Component({
  selector: 'app-toolbar',
  imports: [],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss',
})
export class Toolbar {
  query = '';
  tools: ToolDefinition[];

  constructor(private registry: ToolRegistry) {
    this.tools = registry.list();
  }

  get filteredTools(): ToolDefinition[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.tools;
    return this.tools.filter(t => t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
  }

  onDragStart(ev: DragEvent, toolId: ToolId) {
    console.log('DRAG START', toolId);

    if (!ev.dataTransfer) {
      console.log('NO DATATRANSFER');
      return;
    }

    ev.dataTransfer.effectAllowed = 'copy';
    ev.dataTransfer.setData(MIME_TOOL, toolId);

    console.log('SET TYPES:', ev.dataTransfer.types);
  }
}
