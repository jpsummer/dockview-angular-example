import { Component, signal } from '@angular/core';
import { DockviewHostComponent } from './dockview-host/dockview-host-component/dockview-host-component';
import { HelloPanelComponent } from './hello-panel/hello-panel-component/hello-panel-component';
import { Boolean } from './boolean/boolean/boolean';
import { Toolbar } from './toolbar/toolbar/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DockviewHostComponent, Toolbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dockview-angular-example');
  components = {
    hello: HelloPanelComponent,
    boolean: Boolean
  };

  onReady(api: any) {
  const hello = api.addPanel({
    id: 'p1',
    component: 'hello',
    title: 'Hello World',
    params: { from: 'Angular 20', when: new Date().toISOString() },
  });
  api.addPanel({
    id: 'p2',
    component: 'boolean',
    title: 'Boolean',
    params: { from: 'Angular 20', when: new Date().toISOString() },
    position: {
      referencePanel: hello, direction: 'right'
    }
  });
}
}
