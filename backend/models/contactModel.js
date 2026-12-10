// Import database connection
import db from "../config/db.js";

const Contact = {
  // Insert new contact message into database
  create: (data, callback) => {
    const sql =
      "INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)";
    db.query(
      sql,
      [data.name, data.email, data.phone, data.subject, data.message],
      callback,
    );
  },

  // Get all contact messages, newest first
  getAll: (callback) => {
    db.query(
      "SELECT * FROM contact_messages ORDER BY created_at DESC",
      callback,
    );
  },

  // Get single contact message by ID
  getById: (id, callback) => {
    db.query("SELECT * FROM contact_messages WHERE id = ?", [id], callback);
  },

  // Update contact message by ID - Admin can edit
  update: (id, data, callback) => {
    const sql =
      "UPDATE contact_messages SET name = ?, email = ?, phone = ?, subject = ?, message = ? WHERE id = ?";
    db.query(
      sql,
      [data.name, data.email, data.phone, data.subject, data.message, id],
      callback,
    );
  },

  // Delete contact message by ID - Admin can delete
  delete: (id, callback) => {
    db.query("DELETE FROM contact_messages WHERE id = ?", [id], callback);
  },
};

export default Contact;
