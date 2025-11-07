import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CircularProgressBar } from './circular-progress-bar';

describe('CircularProgressBar', () => {
  let component: CircularProgressBar;
  let fixture: ComponentFixture<CircularProgressBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CircularProgressBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CircularProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
