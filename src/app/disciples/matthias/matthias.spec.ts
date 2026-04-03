import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Matthias } from './matthias';

describe('Matthias', () => {
  let component: Matthias;
  let fixture: ComponentFixture<Matthias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Matthias],
    }).compileComponents();

    fixture = TestBed.createComponent(Matthias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
