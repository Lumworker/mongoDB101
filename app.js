// server.js
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/bookRoutes'); // <<-- (1) เรียกใช้ routes

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json());

// 1. การเชื่อมต่อกับ MongoDB ... (เหมือนเดิม)
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB!'))
  .catch(err => console.error('❌ MongoDB connection error:', err));
  
// 2. ใช้ Routes API
app.use('/api/books', bookRoutes); // <<-- (2) ต้องมีบรรทัดนี้

// 3. Route พื้นฐานสำหรับทดสอบ (ควรเก็บไว้)
app.get('/', (req, res) => {
  res.send('Welcome to the Node.js MongoDB API!');
});

// 4. เริ่ม Server ... (เหมือนเดิม)
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});