import express from "express";
import * as galleryController from "../controllers/galleryController.js";
import upload from "../config/upload.js";
import * as authModule from "../middleware/auth.js";

const router = express.Router();

// auth.js me chahe default ho, chahe named export ho, ye line dono ko pakar legi
const auth =
  authModule.default ||
  authModule.verifyToken ||
  authModule.auth ||
  authModule.authenticateToken;

router.get("/", galleryController.getAllGallery);
router.post("/", auth, upload.single("image"), galleryController.createGallery);
router.put(
  "/:id",
  auth,
  upload.single("image"),
  galleryController.updateGallery,
);
router.delete("/:id", auth, galleryController.deleteGallery);

export default router;

