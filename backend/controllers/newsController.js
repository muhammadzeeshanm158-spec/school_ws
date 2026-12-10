import * as newsModel from '../models/newsModel.js';

// Sab News lao
export const getAllNews = (req, res) => {
  newsModel.getAllNews((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Nayi News add karo
export const createNews = (req, res) => {
  const data = {
    title: req.body.title,
    description: req.body.description,
    news_date: req.body.news_date,
    image: req.file ? req.file.filename : null
  };
  newsModel.createNews(data, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: result.insertId });
  });
};

// News update karo
export const updateNews = (req, res) => {
  const data = {
    title: req.body.title,
    description: req.body.description,
    news_date: req.body.news_date,
    image: req.file ? req.file.filename : req.body.oldImage
  };
  newsModel.updateNews(req.params.id, data, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
};

// News delete karo
export const deleteNews = (req, res) => {
  newsModel.deleteNews(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
};