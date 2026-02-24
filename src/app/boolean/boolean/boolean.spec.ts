import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Boolean } from './boolean';

describe('Boolean', () => {
  let component: Boolean;
  let fixture: ComponentFixture<Boolean>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boolean]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Boolean);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
