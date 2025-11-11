require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/userModel');

const app = express();

// Middleware untuk membaca JSON
app.use(express.json());

// ====== KONEKSI MONGODB ATLAS ======
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Atlas Connected'))
  .catch(err => console.log('❌ MongoDB Connection Error:', err));

// ====== ROUTES ======

// CREATE - Tambah data user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.create({ name, email });
    res.status(201).json({
      message: 'User created successfully',
      data: user
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET - Ambil semua data user
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ====== JALANKAN SERVER ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));