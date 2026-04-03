import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lastsupper } from './lastsupper';

describe('Lastsupper', () => {
  let component: Lastsupper;
  let fixture: ComponentFixture<Lastsupper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lastsupper],
    }).compileComponents();

    fixture = TestBed.createComponent(Lastsupper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
