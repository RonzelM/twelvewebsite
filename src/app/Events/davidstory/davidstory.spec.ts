import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Davidstory } from './davidstory';

describe('Davidstory', () => {
  let component: Davidstory;
  let fixture: ComponentFixture<Davidstory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Davidstory],
    }).compileComponents();

    fixture = TestBed.createComponent(Davidstory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
