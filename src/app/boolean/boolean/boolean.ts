import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-boolean',
  imports: [],
  templateUrl: './boolean.html',
  styleUrl: './boolean.scss',
})
export class Boolean {
  @Input() params: any;
  protected state: boolean = false;
  protected viewText = signal(this.state);

  changeText() {
    this.state = !this.state;
    this.viewText.set(this.state);
  }
}
