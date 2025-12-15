// routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// กำหนดเส้นทางหลักสำหรับทรัพยากร 'books'
// URL: /api/books

router.route('/')
  // GET /api/books: ดึงข้อมูลหนังสือทั้งหมด
  .get(bookController.getBooks)  
  
  // POST /api/books: สร้างหนังสือใหม่
  .post(bookController.createBook); 

// (ในอนาคต: เราสามารถเพิ่มเส้นทางสำหรับ ID เฉพาะที่นี่)
// router.route('/:id') 
//   .get(bookController.getBookById) 
//   .put(bookController.updateBook)
//   .delete(bookController.deleteBook);

module.exports = router;