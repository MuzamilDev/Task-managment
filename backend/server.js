// server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');

// Load env vars
dotenv.config({ path: './config/config.env' });
connectDB();
const tasks = require('./routes/tasks');
const app = express();
// JSON request
app.use(express.json());
// Enable 
app.use(cors()); // ADD THIS LINE BEFORE YOUR ROUTES
// Mount routers
app.use('/api/v1/tasks', tasks);
const PORT = process.env.PORT || 5000;
const server = app.listen(
    PORT,
    console.log(`Server running on port ${PORT}`)
);
module.exports = app; //EXPORT THE APP FOR TESTING 