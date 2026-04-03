import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exodus } from './exodus';

describe('Exodus', () => {
  let component: Exodus;
  let fixture: ComponentFixture<Exodus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exodus],
    }).compileComponents();

    fixture = TestBed.createComponent(Exodus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
