import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LucideAngularModule, Eye, EyeOff } from 'lucide-angular';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css',
})
export class AdminLoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = signal('');
  isLoading = signal(false);

  // Password show / hide ke liye
  showPassword = signal(false);
  readonly Eye = Eye;
  readonly EyeOff = EyeOff;

  togglePassword() {
    this.showPassword.set(!this.showPassword());
  }

  onLogin() {
    if (!this.username || !this.password) {
      this.error.set('Username and password are required');
      return;
    }
    this.isLoading.set(true);
    this.auth.login(this.username, this.password).subscribe({
      next: (res) => {
        this.auth.saveToken(res.token);
        this.router.navigate(['/admin']);
      },
      error: () => {
        this.isLoading.set(false);
        this.error.set('Username ya password galat hai');
      },
    });
  }
}
