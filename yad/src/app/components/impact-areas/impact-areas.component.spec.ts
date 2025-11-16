import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImpactAreasComponent } from './impact-areas.component';

describe('ImpactAreasComponent', () => {
  let component: ImpactAreasComponent;
  let fixture: ComponentFixture<ImpactAreasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImpactAreasComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ImpactAreasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
