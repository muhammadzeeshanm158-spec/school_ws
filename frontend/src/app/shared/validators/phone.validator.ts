// src/app/shared/validators/phone.validator.ts

import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Custom phone number validator
 * 
 * Valid formats:
 * - 03001234567
 * - 03XX-XXXXXXX
 * - +92-300-1234567
 * - +92 300 1234567
 * - (021) 1234567
 * 
 * Rules:
 * - Sirf digits, +, -, space, (), allowed
 * - Total 7 se 15 characters ke beech
 * 
 * Returns:
 * - null → valid
 * - { phone: true } → invalid
 * 
 * Empty value → null return (kyunki Validators.required separately handle karta hai)
 */
export function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    // Empty value — required validator handle karega
    if (!value || value.trim() === '') {
      return null;
    }

    // Regex: digits, +, -, space, () — 7 to 15 chars
    const phoneRegex = /^[\d+\-\s()]{7,15}$/;

    // Agar match nahi karta → error return
    if (!phoneRegex.test(value.trim())) {
      return { phone: true };
    }

    // Valid
    return null;
  };
}