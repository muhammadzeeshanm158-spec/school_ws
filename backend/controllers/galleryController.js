import * as Gallery from '../models/galleryModel.js';

export const getAllGallery = (req, res) => {
  Gallery.getAllGallery((err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

export const createGallery = (req, res) => {
  const { title, category } = req.body;
  const image = req.file ? req.file.filename : null;
  Gallery.createGallery({ title, category, image }, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.status(201).json({ message: 'Gallery created', id: result.insertId });
  });
};

// ===== YE NAYA HAI - Edit ke liye =====
export const updateGallery = (req, res) => {
  const { id } = req.params;
  const { title, category } = req.body;
  const data = { title, category };
  // Agar nayi image upload hui hai to hi bhejo
  if (req.file) {
    data.image = req.file.filename;
  }
  Gallery.updateGallery(id, data, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Gallery not found' });
    }
    res.json({ message: 'Gallery updated' });
  });
};

export const deleteGallery = (req, res) => {
  const { id } = req.params;
  Gallery.deleteGallery(id, (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: 'Gallery deleted' });
  });
};