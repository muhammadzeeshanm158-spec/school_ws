// Admin login controller
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/adminModel.js";

export const login = (req, res) => {
  const { username, password } = req.body;
  Admin.findByUsername(username, (err, results) => {
    if (err || results.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "Username ya password galat hai" });
    }
    const admin = results[0];
    const isMatch = bcrypt.compareSync(password, admin.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Username ya password galat hai" });
    }
    // Token banao - 1 din ke liye
    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.json({ success: true, token, username: admin.username });
  });
};

// Pehla admin banane ke liye - sirf ek baar chalana hai
export const createFirstAdmin = (req, res) => {
  const hashed = bcrypt.hashSync("admin123", 10);
  Admin.create("admin", hashed, (err, result) => {
    if (err)
      return res
        .status(500)
        .json({ success: false, message: "Admin pehle se hai ya error hai" });
    res.json({
      success: true,
      message: "Admin ban gaya - username: admin, password: admin123",
    });
  });
};
