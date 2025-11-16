import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UrgentCtaComponent } from './urgent-cta.component';

describe('UrgentCtaComponent', () => {
  let component: UrgentCtaComponent;
  let fixture: ComponentFixture<UrgentCtaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UrgentCtaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UrgentCtaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
