import db from '../config/db.js';

export const getAllGallery = (cb) => {
  db.query('SELECT * FROM gallery ORDER BY created_at DESC', cb);
};

export const createGallery = (data, cb) => {
  const { title, category, image } = data;
  db.query(
    'INSERT INTO gallery (title, category, image) VALUES (?, ?, ?)',
    [title, category, image],
    cb
  );
};

// ===== YE NAYA HAI - Edit ke liye =====
export const updateGallery = (id, data, cb) => {
  const { title, category, image } = data;
  // Agar nayi image aayi hai to image bhi update karo, warna purani hi rehne do
  if (image) {
    db.query(
      'UPDATE gallery SET title = ?, category = ?, image = ? WHERE id = ?',
      [title, category, image, id],
      cb
    );
  } else {
    db.query(
      'UPDATE gallery SET title = ?, category = ? WHERE id = ?',
      [title, category, id],
      cb
    );
  }
};

export const deleteGallery = (id, cb) => {
  db.query('DELETE FROM gallery WHERE id=?', [id], cb);
};