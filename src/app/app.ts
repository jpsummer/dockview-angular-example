import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DockviewHostComponent } from './dockview-host/dockview-host-component/dockview-host-component';
import { HelloPanelComponent } from './hello-panel/hello-panel-component/hello-panel-component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, DockviewHostComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dockview-angular-example');
  components = {
    hello: HelloPanelComponent,
  };

  onReady(api: any) {
  api.addPanel({
    id: 'p1',
    component: 'hello',
    title: 'Hello',
    params: { from: 'Angular 20', when: new Date().toISOString() },
  });
  api.addPanel({
    id: 'p2',
    component: 'hello',
    title: 'Hello2',
    params: { from: 'Angular 20', when: new Date().toISOString() },
  });
}
}
