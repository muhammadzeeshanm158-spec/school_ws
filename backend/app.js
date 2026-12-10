// Import Express framework to create the server
import express from 'express';
// Import CORS to allow frontend (Angular) to access the backend
import cors from 'cors';
// Import contact routes for Contact Us form
import contactRoutes from './routes/contactRoutes.js';
// Import admission routes for Admission form
import admissionRoutes from './routes/admissionRoutes.js';
// Import admin routes for Admin Login
import adminRoutes from './routes/adminRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';

// Create Express application
const app = express();

// Enable CORS - allows requests from different origin (frontend)
app.use(cors());
// Parse incoming JSON data from request body
app.use(express.json());

// Register contact routes - frontend uses /api/contacts (plural)
app.use('/api/contacts', contactRoutes);
// Register admission routes - frontend uses /api/admissions (plural)
app.use('/api/admissions', admissionRoutes);
// Register admin routes - frontend uses /api/admin/login
app.use('/api/admin', adminRoutes);
// Photo ko browser me dikhane ke liye
app.use('/uploads', express.static('uploads'));
app.use('/api/news', newsRoutes);
app.use('/api/gallery', galleryRoutes);

// Default test route - to check if backend is running
app.get('/', (req, res) => {
  res.send('School Backend Chal Raha Hai');
});

// Export app so it can be used in server.js
export default app;
