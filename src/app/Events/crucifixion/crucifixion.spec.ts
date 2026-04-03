import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Crucifixion } from './crucifixion';

describe('Crucifixion', () => {
  let component: Crucifixion;
  let fixture: ComponentFixture<Crucifixion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Crucifixion],
    }).compileComponents();

    fixture = TestBed.createComponent(Crucifixion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
