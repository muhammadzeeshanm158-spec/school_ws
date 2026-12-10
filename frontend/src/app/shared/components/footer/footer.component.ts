import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [ FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  // Dynamic copyright year
  currentYear = new Date().getFullYear();
  
  // Newsletter success state
  newsletterSuccess = signal(false);
  
  onNewsletterSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Newsletter email:', form.value.email);
      // Abhi backend nahi — sirf local success message
      this.newsletterSuccess.set(true);
      form.reset();
      setTimeout(() => this.newsletterSuccess.set(false), 5000);
    }
  }
}