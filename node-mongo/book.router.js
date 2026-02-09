const express = require('express');
const router = express.Router();
const controller = require('./book.controller.js');

// POST /api/book - create a new book
router.post('/api/book', controller.createBook);

// GET /api/book/:id - retrieve one book by id
router.get('/api/book/:id', controller.getBook);

// GET /api/books - retrieve all books
router.get('/api/books', controller.books);

// PUT /api/book - update a book
router.put('/api/book', controller.updateBook);

// DELETE /api/book/:id - remove a book by id
router.delete('/api/book/:id', controller.deleteBook);

module.exports = router;
