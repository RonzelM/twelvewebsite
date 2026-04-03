import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Videorecom } from './videorecom';

describe('Videorecom', () => {
  let component: Videorecom;
  let fixture: ComponentFixture<Videorecom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Videorecom],
    }).compileComponents();

    fixture = TestBed.createComponent(Videorecom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
