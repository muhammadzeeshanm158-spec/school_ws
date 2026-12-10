// Clean Database Script
// This script deletes all test data from tables
// It keeps Admin user safe - Admin will NOT be deleted
// Run: npm run clean:db

import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const db = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

console.log('Connected to Database...');

try {
  // Delete test data from all tables
  await db.query('DELETE FROM contact_messages');
  console.log('Contact messages cleaned');

  await db.query('DELETE FROM admission_forms');
  console.log('Admission forms cleaned');

  await db.query('DELETE FROM news');
  console.log('News cleaned');

  await db.query('DELETE FROM gallery');
  console.log('Gallery cleaned');

  // Reset ID to start from 1 again
  await db.query('ALTER TABLE contact_messages AUTO_INCREMENT = 1');
  await db.query('ALTER TABLE admission_forms AUTO_INCREMENT = 1');
  await db.query('ALTER TABLE news AUTO_INCREMENT = 1');
  await db.query('ALTER TABLE gallery AUTO_INCREMENT = 1');
  console.log('IDs reset to 1');

  console.log('Database Cleaned Successfully! Admin is safe.');
} catch (error) {
  console.log('Error cleaning database:', error.message);
} finally {
  await db.end();
  process.exit(0);
}

