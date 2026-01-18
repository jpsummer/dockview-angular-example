import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DockviewHostComponent } from './dockview-host-component';

describe('DockviewHostComponent', () => {
  let component: DockviewHostComponent;
  let fixture: ComponentFixture<DockviewHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DockviewHostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DockviewHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
