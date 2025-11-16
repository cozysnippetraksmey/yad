import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MakeDifferenceComponent } from './make-difference.component';

describe('MakeDifferenceComponent', () => {
  let component: MakeDifferenceComponent;
  let fixture: ComponentFixture<MakeDifferenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MakeDifferenceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MakeDifferenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
