import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lionsden } from './lionsden';

describe('Lionsden', () => {
  let component: Lionsden;
  let fixture: ComponentFixture<Lionsden>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lionsden],
    }).compileComponents();

    fixture = TestBed.createComponent(Lionsden);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
