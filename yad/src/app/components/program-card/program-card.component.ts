import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import {Program} from '../../../shared/models/program.model';

@Component({
  selector: 'app-program-card',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './program-card.component.html',
  styleUrl: './program-card.component.scss'
})
export class ProgramCardComponent {
  @Input({ required: true }) program!: Program;
  onImageError(event: any) {
    event.target.src = 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  }
}
