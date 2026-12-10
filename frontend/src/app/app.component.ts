import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet, Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { ScrollProgressComponent } from './shared/components/scroll-progress/scroll-progress.component';
import { BackToTopComponent } from './shared/components/back-to-top/back-to-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    LoaderComponent,
    ScrollProgressComponent,
    BackToTopComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  loading = signal(true);
  private router = inject(Router);

  // Agar ye true hai to Navbar + Footer chup jayega
  hideLayout = signal(false);

  ngOnInit() {
    // 1. Initial Loader (Website pehli baar khulne pe 2 second - Normal)
    setTimeout(() => {
      this.loading.set(false);
    }, 1500);

    // 2. Route Change Loader (Page change hone pe 1.5 second)
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loading.set(true);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        // ✅ 1500ms (1.5s) ka delay taaki loader smoothly dikhe
        setTimeout(() => {
          this.loading.set(false);
        }, 1000);
      }

      // 3. Admin pages pe Layout chupao
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        // Login aur Admin page pe Navbar + Footer mat dikhao
        if (url.startsWith('/admin-login') || url.startsWith('/admin')) {
          this.hideLayout.set(true);
        } else {
          this.hideLayout.set(false);
        }
      }
    });
  }
}