import { Component, Input, signal, viewChild } from '@angular/core';

@Component({
  standalone: true,
  templateUrl: './hello-panel-component.html',
})
export class HelloPanelComponent {
  @Input() params: any;
  protected state: boolean = false;
  protected viewText = signal("hello");

  changeText() {
    this.state = !this.state;
    this.state ? this.viewText.set("world") : this.viewText.set("hello");
  }
}