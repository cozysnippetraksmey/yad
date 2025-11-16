import { Component, signal } from '@angular/core';
import { NewsCardComponent } from '../../components/news-card/news-card.component';
import { NEWS, News } from '../../../shared/data/news.data';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [NewsCardComponent],
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent {
  allNews = NEWS;
  filteredNews = signal<News[]>(NEWS);
  activeFilter = signal<string>('all');
  searchTerm = signal<string>('');

  filterNews(category: string) {
    this.activeFilter.set(category);
    this.applyFilters();
  }

  onSearch(term: string) {
    this.searchTerm.set(term);
    this.applyFilters();
  }

  private applyFilters() {
    let filtered = this.allNews;

    // Apply category filter
    if (this.activeFilter() !== 'all') {
      filtered = filtered.filter(item => item.category === this.activeFilter());
    }

    // Apply search filter
    if (this.searchTerm().trim()) {
      const term = this.searchTerm().toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(term) ||
        item.excerpt.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
      );
    }

    this.filteredNews.set(filtered);
  }

  // Get unique categories for filter buttons
  get categories(): string[] {
    return ['all', ...new Set(this.allNews.map(item => item.category))];
  }
}
