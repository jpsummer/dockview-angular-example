import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <div style="padding: 12px">
      <h3>Hello panel</h3>
      <pre>{{ params }}</pre>
    </div>
  `,
})
export class HelloPanelComponent {
  @Input() params: any;
}