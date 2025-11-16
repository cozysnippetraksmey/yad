import { Component, Input } from '@angular/core';
import { News } from '../../../shared/data/news.data';  // ← ONLY THIS

@Component({
  selector: 'app-news-card',
  standalone: true,
  templateUrl: './news-card.component.html',
  styleUrl: './news-card.component.scss'
})
export class NewsCardComponent {
  @Input() news!: News;  // ← Use shared type
}
