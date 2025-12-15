// controllers/bookController.js
const Book = require('../models/Book.js'); // นำเข้า Book Model ที่เราสร้างไว้

exports.createBook = async (req, res) => {
  try {
    // ข้อมูลที่จะสร้างจะอยู่ใน req.body (เนื่องจากใช้ app.use(express.json()))
    const newBook = new Book(req.body);
    
    // บันทึกข้อมูลลงใน MongoDB
    const book = await newBook.save();
    
    // ส่งข้อมูลที่ถูกบันทึกกลับไปพร้อมสถานะ 201 (Created)
    res.status(201).json(book); 

  } catch (err) {
    console.error(err.message);
    // หากข้อมูลไม่ถูกต้องตาม Schema (เช่น ไม่ใส่ title) จะส่ง 400 Bad Request
    res.status(400).json({ 
        message: 'Error creating book', 
        error: err.message 
    }); 
  }
};

exports.getBooks = async (req, res) => {
  try {
    // ใช้ Book.find() เพื่อดึง Document ทั้งหมดจาก Collection 'books'
    const books = await Book.find();
    
    // ส่ง Array ของข้อมูลหนังสือกลับไปพร้อมสถานะ 200 (OK)
    res.status(200).json(books); 
    
  } catch (err) {
    console.error(err.message);
    // หากมีปัญหาเซิร์ฟเวอร์ในการดึงข้อมูล
    res.status(500).json({ 
        message: 'Error fetching books', 
        error: 'Internal Server Error' 
    });
  }
};