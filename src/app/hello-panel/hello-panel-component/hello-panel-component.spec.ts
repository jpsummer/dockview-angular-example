import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelloPanelComponent } from './hello-panel-component';

describe('HelloPanelComponent', () => {
  let component: HelloPanelComponent;
  let fixture: ComponentFixture<HelloPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloPanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HelloPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
