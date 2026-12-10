import { Component, signal, HostListener } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [],
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.css'
})
export class BackToTopComponent {
  
  // Signal: button dikhana hai ya nahi
  show = signal(false);
  
  // Window scroll pe check
  @HostListener('window:scroll')
  onScroll() {
    this.show.set(window.scrollY > 500);
  }
  
  // Click pe top pe smooth scroll
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}