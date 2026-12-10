import { Component, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { phoneValidator } from '../../shared/validators/phone.validator';
import { AdmissionService } from '../../core/services/admission.service';

@Component({
  selector: 'app-admissions',
  standalone: true,
  imports: [ReactiveFormsModule],   // ← form ke liye
  templateUrl: './admissions.component.html',
  styleUrl: './admissions.component.css'
})
export class AdmissionsComponent {
  private fb = inject(FormBuilder);
  private admissionService = inject(AdmissionService);

  isSubmitting = signal(false);
  submitSuccess = signal(false);

  admissionForm = this.fb.group({
    studentName: ['', Validators.required],
    guardianName: ['', Validators.required],
    dob: ['', Validators.required],
    gender: ['', Validators.required],
    classFor: ['', Validators.required],
    prevSchool: [''],
    phone: ['', [Validators.required, phoneValidator()]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    message: ['']
  });

  isFieldInvalid(field: string): boolean {
    const control = this.admissionForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getFieldError(field: string): string {
    const control = this.admissionForm.get(field);
    if (!control) return '';
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('email')) return 'Please enter a valid email.';
    if (control.hasError('phone')) return 'Please enter a valid phone number.';
    return 'Invalid value.';
  }

  onSubmit() {
    if (this.admissionForm.invalid) {
      this.admissionForm.markAllAsTouched();
      return;
    }
    
    this.isSubmitting.set(true);
    
    this.admissionService.submit(this.admissionForm.value as any).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.admissionForm.reset();
        setTimeout(() => this.submitSuccess.set(false), 6000);
      },
      error: () => {
        this.isSubmitting.set(false);
        // Error handling
      }
    });
  }
}