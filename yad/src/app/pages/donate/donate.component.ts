import { Component } from '@angular/core';
import { DonateSectionComponent } from '../../components/donate-section/donate-section.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donate',
  standalone: true,
  imports: [DonateSectionComponent, RouterLink],
  templateUrl: './donate.component.html',
  styleUrl: './donate.component.scss'
})
export class DonateComponent { }
