// src/app/core/models/admission.model.ts

/**
 * Admission form ka payload
 * Ye data frontend se backend ko jaata hai (POST /api/admissions)
 * Fields match karte hain admissions.component.html ke form se
 */
export interface AdmissionPayload {
  studentName: string;      // required
  guardianName: string;     // required
  dob: string;              // required (ISO date string: "2010-05-15")
  gender: string;           // required (Male / Female / Other)
  classFor: string;         // required (Pre-School / Primary / etc.)
  prevSchool?: string;      // optional
  phone: string;            // required (custom validator)
  email: string;            // required (email format)
  address: string;          // required
  message?: string;         // optional
}

/**
 * Backend ka response
 * POST /api/admissions success ke baad
 */
export interface AdmissionResponse {
  success: boolean;
  id?: number;              // MySQL auto-increment ID
  message?: string;         // optional success/error message
}