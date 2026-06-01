import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Itunes } from './itunes';

describe('Itunes', () => {
  let component: Itunes;
  let fixture: ComponentFixture<Itunes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Itunes],
    }).compileComponents();

    fixture = TestBed.createComponent(Itunes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
