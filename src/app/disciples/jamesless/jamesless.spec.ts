import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jamesless } from './jamesless';

describe('Jamesless', () => {
  let component: Jamesless;
  let fixture: ComponentFixture<Jamesless>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jamesless],
    }).compileComponents();

    fixture = TestBed.createComponent(Jamesless);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
