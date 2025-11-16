import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-urgent-cta',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './urgent-cta.component.html',
  styleUrl: './urgent-cta.component.scss'
})
export class UrgentCtaComponent {}
