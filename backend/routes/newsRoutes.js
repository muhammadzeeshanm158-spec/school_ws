import express from 'express';
import upload from '../config/upload.js';
import { getAllNews, createNews, updateNews, deleteNews } from '../controllers/newsController.js';

const router = express.Router();

router.get('/', getAllNews);
router.post('/', upload.single('image'), createNews);
router.put('/:id', upload.single('image'), updateNews);
router.delete('/:id', deleteNews);

export default router;