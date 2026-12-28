const express = require('express');
const connectDB = require('./db');
const User = require('./models/User');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB();

// Middleware to parse POST request data (URL-encoded)
app.use(express.urlencoded({ extended: true }));

// Serve static files (like HTML, CSS, JS)
app.use(express.static('public'));


// Create a new user
app.post('/users', async (req, res) => {
try {
const user = await User.create(req.body);
res.status(201).json(user);
  } catch (error) {
console.error(error);
res.status(500).json({ message: 'Server Error', error });
  }
});

// Get all users
app.get('/users', async (req, res) => {
try {
const users = await User.find();
res.status(200).json(users);
  } catch (error) {
console.error(error);
res.status(500).json({ message: 'Server Error', error });
  }
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});
