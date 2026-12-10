import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CountUpDirective } from '../../shared/directives/count-up.directive';
import { AboutComponent } from '../about/about.component';
import { AcademicsComponent } from '../academics/academics.component';
import { FacultyComponent } from '../faculty/faculty.component';
import { GalleryComponent } from '../gallery/gallery.component';
import { NewsComponent } from '../news/news.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, CountUpDirective, AboutComponent, AcademicsComponent, FacultyComponent, GalleryComponent, NewsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // Slider ke liye state (by default sab closed rahenge)
  expandedSections: { [key: string]: boolean } = {
    // about: false,
    // academics: false,
    // faculty: false,
      more: false

  };

  // Jab button click ho toh section Home pe hi open/close ho, route change NAHI hoga
  toggleSection(section: string) {
    this.expandedSections[section] = !this.expandedSections[section];
  }
}