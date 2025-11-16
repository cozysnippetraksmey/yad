import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  imports: [
    RouterLink
  ],
  styleUrl: './hero.component.scss'
})
export class HeroComponent {}
