import express from "express";
import { login, createFirstAdmin } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", login);
router.post("/create-first", createFirstAdmin);

export default router;



