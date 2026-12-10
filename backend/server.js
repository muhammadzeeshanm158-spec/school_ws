// Import dotenv to load environment variables from .env file
import dotenv from 'dotenv';
dotenv.config();

// Import the 【entity-Express¦canonical_name=Express】 app from app.js
import app from './app.js';

// Get PORT from .env file, if not found use 5000 as default
const PORT = process.env.PORT || 5000;

// Start the server and listen on the defined PORT
app.listen(PORT, () => {
  console.log(`Backend chal raha hai port ${PORT} pe`);
});