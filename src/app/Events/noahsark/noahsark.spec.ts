import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Noahsark } from './noahsark';

describe('Noahsark', () => {
  let component: Noahsark;
  let fixture: ComponentFixture<Noahsark>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Noahsark],
    }).compileComponents();

    fixture = TestBed.createComponent(Noahsark);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
