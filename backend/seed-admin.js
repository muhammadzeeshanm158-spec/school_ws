// Seed file to create first Admin - Run once
// Command: npm run seed:admin
import bcrypt from "bcryptjs";
import db from "./config/db.js";

const username = "admin";
const password = "admin123";

console.log("Admin banaya ja raha hai...");

// Check karo Admin pehle se hai ya nahi
db.query(
  "SELECT * FROM admins WHERE username = ?",
  [username],
  (err, results) => {
    if (err) {
      console.log("Error:", err.message);
      process.exit(1);
    }

    if (results.length > 0) {
      console.log("Admin pehle se bana hua hai!");
      console.log("Username: admin");
      console.log("Password: admin123 (agar tumne change nahi kiya to)");
      process.exit(0);
    }

    // Password ko hash karo
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Admin ko database me daalo
    db.query(
      "INSERT INTO admins (username, password) VALUES (?, ?)",
      [username, hashedPassword],
      (err, result) => {
        if (err) {
          console.log("Admin banane me error:", err.message);
          process.exit(1);
        }
        console.log("-----------------------------------");
        console.log("Admin ban gaya! ✅");
        console.log("Username: admin");
        console.log("Password: admin123");
        console.log("Ab tum login kar sakte ho");
        console.log("-----------------------------------");
        process.exit(0);
      },
    );
  },
);
