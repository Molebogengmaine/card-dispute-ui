import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisputeForm } from './dispute-form';

describe('DisputeForm', () => {
  let component: DisputeForm;
  let fixture: ComponentFixture<DisputeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisputeForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisputeForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
