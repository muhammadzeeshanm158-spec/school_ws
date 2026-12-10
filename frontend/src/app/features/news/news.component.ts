import { Component, signal, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../core/services/news.service';

interface NewsItem {
  day: string;
  month: string;
  category: string;
  title: string;
  excerpt: string;
  image?: string;
}

interface Countdown {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css',
})
export class NewsComponent implements OnInit, OnDestroy {
  private newsService = inject(NewsService);

  // ===== Purani 4 Card - Inko bacha ke rakha hai =====
  private staticNews: NewsItem[] = [
    {
      day: '12',
      month: 'Sep',
      category: 'Exam Update',
      title: 'Mid-Term Examination Schedule Released',
      excerpt:
        'Timetables for Grades 1–12 are now available from the class coordinators.',
    },
    {
      day: '20',
      month: 'Sep',
      category: 'Parent Meeting',
      title: 'Term 1 Parent–Teacher Meeting',
      excerpt:
        'An opportunity to review progress and discuss learning goals with class teachers.',
    },
    {
      day: '03',
      month: 'Oct',
      category: 'Competition',
      title: 'Inter-School Debate Championship',
      excerpt:
        'Our senior debate team advances to the regional finals this month.',
    },
    {
      day: '15',
      month: 'Oct',
      category: 'Sports',
      title: 'Inter-House Football Tournament Kicks Off',
      excerpt: 'Four houses compete for the championship shield this term.',
    },
  ];

  // Shuru me purani wali hi dikhao
  newsItems: NewsItem[] = [...this.staticNews];

  countdown = signal<Countdown>({
    days: '00',
    hours: '00',
    mins: '00',
    secs: '00',
  });

  private targetDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  private intervalId: any;

  ngOnInit() {
    this.tick();
    this.intervalId = setInterval(() => this.tick(), 1000);
    this.loadNewsFromBackend();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // ===== Image ka sahi rasta =====
  getImageUrl(image: string | undefined): string {
    if (!image) return '';
    let clean = image.replace(/\\/g, '/');
    if (clean.startsWith('http')) return clean;
    if (clean.startsWith('uploads/')) return `http://localhost:5000/${clean}`;
    if (!clean.includes('/')) return `http://localhost:5000/uploads/${clean}`;
    return `http://localhost:5000/${clean}`;
  }

  private loadNewsFromBackend() {
    this.newsService.getAll().subscribe({
      next: (data: any[]) => {
        if (data && data.length > 0) {
          const backendNews = data.map((n: any) => {
            const d = n.news_date ? new Date(n.news_date) : new Date();
            const monthNames = [
              'Jan',
              'Feb',
              'Mar',
              'Apr',
              'May',
              'Jun',
              'Jul',
              'Aug',
              'Sep',
              'Oct',
              'Nov',
              'Dec',
            ];
            return {
              day: String(d.getDate()).padStart(2, '0'),
              month: monthNames[d.getMonth()],
              category: 'News',
              title: n.title,
              excerpt: n.description,
              image: n.image ? this.getImageUrl(n.image) : undefined,
            };
          });
          // ===== FIX - Dono mila do =====
          // Pehle tha: this.newsItems = backendNews (purani gayab ho jati thi)
          // Ab hai: pehle nayi, phir purani
          this.newsItems = [...backendNews, ...this.staticNews];
        }
      },
      error: (err) => {
        console.log('News backend se nahi aayi, static dikha rahe hain', err);
      },
    });
  }

  private tick() {
    const diff = this.targetDate.getTime() - Date.now();
    if (diff <= 0) {
      this.countdown.set({ days: '00', hours: '00', mins: '00', secs: '00' });
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    const pad = (n: number) => String(n).padStart(2, '0');
    this.countdown.set({
      days: pad(days),
      hours: pad(hours),
      mins: pad(mins),
      secs: pad(secs),
    });
  }

  // Agar photo nahi mili to toota hua icon chhupao
  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    if (img) {
      img.style.display = 'none';
      const wrap = img.parentElement;
      if (wrap) wrap.style.display = 'none';
    }
  }
}