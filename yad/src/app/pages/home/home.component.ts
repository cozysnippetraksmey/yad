import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { DonateSectionComponent } from '../../components/donate-section/donate-section.component';
import { PROGRAMS } from '../../../shared/data/programs.data';
import { NEWS } from '../../../shared/data/news.data';
import { StatsGridComponent } from '../../components/stats-grid/stats-grid.component';
import { MissionComponent } from '../../components/mission/mission.component';
import { ImpactAreasComponent } from '../../components/impact-areas/impact-areas.component';
import { MakeDifferenceComponent } from '../../components/make-difference/make-difference.component';
import { UrgentCtaComponent } from '../../components/urgent-cta/urgent-cta.component';
import { StoriesSectionComponent } from '../../components/stories-section/stories-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    DonateSectionComponent,
    StatsGridComponent,
    MissionComponent,
    ImpactAreasComponent,
    MakeDifferenceComponent,
    UrgentCtaComponent,
    StoriesSectionComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  programs = PROGRAMS;
  news = NEWS;
}
