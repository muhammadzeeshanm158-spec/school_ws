// Import Express to create router
import express from "express";
// Import contact controller functions
import {
  submitContact,
  getContacts,
  updateContact,
  deleteContact,
} from "../controllers/contactController.js";
// Import auth middleware to protect admin routes
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Public Route - Anyone can submit contact form, no login needed
router.post("/", submitContact);

// Protected Routes - Only logged-in Admin can access
// Get all contact messages
router.get("/", verifyToken, getContacts);
// Update contact message by ID
router.put("/:id", verifyToken, updateContact);
// Delete contact message by ID
router.delete("/:id", verifyToken, deleteContact);

export default router;
