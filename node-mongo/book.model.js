const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: String,
  author: String
}, { 
  collection: 'books', // Explicitly specify the collection name
  strict: false // Allow fields not defined in schema
}); 

module.exports = mongoose.model('Book', bookSchema);
