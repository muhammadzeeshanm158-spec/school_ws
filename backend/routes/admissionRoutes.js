// Import Express to create router
import express from 'express';
// Import admission controller functions
import { submitAdmission, getAdmissions, getByGrNumber, updateAdmission, deleteAdmission } from '../controllers/admissionController.js';
// Import auth middleware to protect admin routes
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public Route - Anyone can submit admission form, no login needed
router.post('/', submitAdmission);

// Protected Routes - Only logged-in Admin can access
// Get all admission forms
router.get('/', verifyToken, getAdmissions);

// ===== YE NAYI LINE HAI - GR Number se search =====
// Is ko /:id wali line se UPAR rakha hai, warna 'gr' ko id samajh lega
router.get('/gr/:grNumber', verifyToken, getByGrNumber);

// Update admission form by ID
router.put('/:id', verifyToken, updateAdmission);
// Delete admission form by ID
router.delete('/:id', verifyToken, deleteAdmission);

export default router;