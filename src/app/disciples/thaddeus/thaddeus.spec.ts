import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Thaddeus } from './thaddeus';

describe('Thaddeus', () => {
  let component: Thaddeus;
  let fixture: ComponentFixture<Thaddeus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Thaddeus],
    }).compileComponents();

    fixture = TestBed.createComponent(Thaddeus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
