// Admin model for login
import db from '../config/db.js';

const Admin = {
  // Find admin by username
  findByUsername: (username, callback) => {
    db.query('SELECT * FROM admins WHERE username = ?', [username], callback);
  },
  // Create new admin (sirf pehli baar)
  create: (username, hashedPassword, callback) => {
    db.query('INSERT INTO admins (username, password) VALUES (?, ?)', [username, hashedPassword], callback);
  }
};

export default Admin;

