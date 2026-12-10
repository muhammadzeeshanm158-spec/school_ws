// src/app/core/models/contact.model.ts

/**
 * Contact form ka payload
 * Ye data frontend se backend ko jaata hai (POST /api/contacts)
 * Fields match karte hain contact.component.html ke form se
 */
export interface ContactPayload {
  name: string;             // required
  email: string;            // required (email format)
  phone: string;            // required (custom validator)
  subject: string;          // required
  message: string;          // required
}

/**
 * Backend ka response
 * POST /api/contacts success ke baad
 */
export interface ContactResponse {
  success: boolean;
  id?: number;              // MySQL auto-increment ID
  message?: string;         // optional success/error message
}