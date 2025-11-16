import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { News } from '../../../shared/data/news.data';

@Component({
  selector: 'app-stories-section',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './stories-section.component.html',
  styleUrl: './stories-section.component.scss'
})
export class StoriesSectionComponent {
  @Input() news: News[] = [];
}
