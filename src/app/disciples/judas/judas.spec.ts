import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Judas } from './judas';

describe('Judas', () => {
  let component: Judas;
  let fixture: ComponentFixture<Judas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Judas],
    }).compileComponents();

    fixture = TestBed.createComponent(Judas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
