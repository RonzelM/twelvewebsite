import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Peter } from './peter';

describe('Peter', () => {
  let component: Peter;
  let fixture: ComponentFixture<Peter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Peter],
    }).compileComponents();

    fixture = TestBed.createComponent(Peter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
