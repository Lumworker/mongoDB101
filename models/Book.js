// models/Book.js
const mongoose = require('mongoose');

// กำหนดโครงสร้าง (Schema) ของเอกสาร 'Book'
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'], // กำหนดให้ field นี้จำเป็นต้องมี
    trim: true // ลบช่องว่างหน้า/หลัง
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true
  },
  publishedYear: {
    type: Number,
    // สามารถเพิ่ม validation อื่นๆ ได้ เช่น min/max
  }
}, {
  // ตัวเลือก Schema: เพิ่ม timestamps (createdAt และ updatedAt) ให้โดยอัตโนมัติ
  timestamps: true 
});

// สร้าง Model ชื่อ 'Book' โดยใช้ Schema ที่กำหนด
// Mongoose จะสร้าง Collection ใน MongoDB ชื่อ 'books' (ชื่อพหูพจน์ของ 'Book')
const Book = mongoose.model('Book', bookSchema);

module.exports = Book;