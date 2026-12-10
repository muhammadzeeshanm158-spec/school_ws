import db from '../config/db.js';

export const getAllNews = (cb) => {
  db.query('SELECT * FROM news ORDER BY created_at DESC', cb);
};

export const createNews = (data, cb) => {
  const { title, description, image, news_date } = data;
  db.query(
    'INSERT INTO news (title, description, image, news_date) VALUES (?, ?, ?, ?)',
    [title, description, image, news_date],
    cb
  );
};

export const updateNews = (id, data, cb) => {
  const { title, description, image, news_date } = data;
  db.query(
    'UPDATE news SET title=?, description=?, image=?, news_date=? WHERE id=?',
    [title, description, image, news_date, id],
    cb
  );
};

export const deleteNews = (id, cb) => {
  db.query('DELETE FROM news WHERE id=?', [id], cb);
};