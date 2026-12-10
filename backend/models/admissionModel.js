// Import database connection
import db from "../config/db.js";

const Admission = {
  // Insert new admission form into database
  create: (data, callback) => {
    const sql = `INSERT INTO admission_forms 
      (gr_number, studentName, guardianName, dob, gender, classFor, prevSchool, phone, email, address, message) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    db.query(
      sql,
      [
        data.gr_number || null,
        data.studentName,
        data.guardianName,
        data.dob,
        data.gender,
        data.classFor,
        data.prevSchool || null,
        data.phone,
        data.email,
        data.address,
        data.message || null,
      ],
      callback,
    );
  },

  // Get all admission forms, newest first
  getAll: (callback) => {
    db.query(
      "SELECT * FROM admission_forms ORDER BY created_at DESC",
      callback,
    );
  },

  // Get single admission form by ID
  getById: (id, callback) => {
    db.query("SELECT * FROM admission_forms WHERE id = ?", [id], callback);
  },

  // ===== YE NAYA HAI - GR Number se student dhoondne ke liye =====
  getByGrNumber: (grNumber, callback) => {
    db.query(
      "SELECT * FROM admission_forms WHERE gr_number = ?",
      [grNumber],
      callback,
    );
  },

  // Update admission form by ID - Admin can edit
  update: (id, data, callback) => {
    const sql = `UPDATE admission_forms SET 
      gr_number = ?, studentName = ?, guardianName = ?, dob = ?, gender = ?, classFor = ?, 
      prevSchool = ?, phone = ?, email = ?, address = ?, message = ? 
      WHERE id = ?`;
    db.query(
      sql,
      [
        data.gr_number || null,
        data.studentName,
        data.guardianName,
        data.dob,
        data.gender,
        data.classFor,
        data.prevSchool || null,
        data.phone,
        data.email,
        data.address,
        data.message || null,
        id,
      ],
      callback,
    );
  },

  // Delete admission form by ID - Admin can delete
  delete: (id, callback) => {
    db.query("DELETE FROM admission_forms WHERE id = ?", [id], callback);
  },
};

export default Admission;