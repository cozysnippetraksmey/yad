import { Component } from '@angular/core';
import { ProgramCardComponent } from '../../components/program-card/program-card.component';
import { PROGRAMS } from '../../../shared/data/programs.data';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-programs-page',
  standalone: true,
  imports: [ProgramCardComponent, RouterLink],
  templateUrl: './programs-page.component.html',  // ← FIXED
  styleUrl: './programs-page.component.scss'
})
export class ProgramsPageComponent {
  PROGRAMS = PROGRAMS;
}
