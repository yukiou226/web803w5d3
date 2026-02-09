const mongoose = require('mongoose');
const Book = require('./book.model.js');

exports.createBook = (req, res) => {
  const book = new Book(req.body);
  book
    .save()
    .then(() => {
      res.status(200).json({ message: 'Book created successfully' });
    })
    .catch((err) => {
      res.status(400).send('Failed to create book: ' + err);
    });
};

exports.getBook = (req, res) => {
  Book.findById(req.params.id)
    .then((book) => {
      if (!book) {
        return res.status(404).send('Book not found');
      }
      res.json(book);
    })
    .catch((err) => {
      res.status(500).send('Error retrieving book: ' + err);
    });
};

exports.books = async (req, res) => {
  try {
    const books = await Book.find();
    console.log(`Found ${books.length} books`);
    res.json(books);
  } catch (err) {
    console.error('Error retrieving books:', err);
    res.status(500).send('Error retrieving books: ' + err);
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const result = await Book.findByIdAndRemove(req.params.id);
    if (!result) {
      return res.status(404).send('Book not found');
    }
    res.status(200).json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).send('Error deleting book: ' + err);
  }
};

exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.body._id);
    if (!book) {
      return res.status(404).send('Book not found');
    }
    book.title = req.body.title;
    book.author = req.body.author;
    await book.save();
    res.status(200).json({ message: 'Book updated successfully' });
  } catch (err) {
    res.status(500).send('Error updating book: ' + err);
  }
};
