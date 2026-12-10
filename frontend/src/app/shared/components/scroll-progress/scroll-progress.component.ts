import { Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-scroll-progress',
  standalone: true,
  imports: [],
  templateUrl: './scroll-progress.component.html',
  styleUrl: './scroll-progress.component.css'
})
export class ScrollProgressComponent {
  
  // Signal: 0-100 ke beech scroll percentage
  progress = signal(0);
  
  @HostListener('window:scroll')
  onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    this.progress.set(pct);
  }
  
  // Initial calculation — page load pe
  ngOnInit() {
    this.onScroll();
  }
}