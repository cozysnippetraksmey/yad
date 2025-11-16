import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Program } from '../../../shared/models/program.model';

@Component({
  selector: 'app-impact-areas',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './impact-areas.component.html',
  styleUrl: './impact-areas.component.scss'
})
export class ImpactAreasComponent {
  @Input() programs: Program[] = [];

  getRandomImpactNumber(): number {
    // Generate random impact numbers between 10K and 50K
    const numbers = [15, 25, 30, 42, 18, 35];
    return numbers[Math.floor(Math.random() * numbers.length)];
  }
}
