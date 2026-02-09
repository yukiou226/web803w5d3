const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./book.model.js');
const fs = require('fs');
const path = require('path');

dotenv.config();

const db = process.env.DATABASE || 'mongodb://localhost:27017/react-crud';

// Read the db.json file from web803w3d2
const dbJsonPath = path.join(__dirname, '../../web803w3d2/crud-json-server/db.json');

console.log('Reading books from:', dbJsonPath);

let booksData;
try {
  const fileContent = fs.readFileSync(dbJsonPath, 'utf8');
  const jsonData = JSON.parse(fileContent);
  booksData = jsonData.posts || [];
  console.log(`Found ${booksData.length} books in db.json`);
} catch (error) {
  console.error('Error reading db.json:', error);
  process.exit(1);
}

mongoose
  .connect(db, {
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
  })
  .then(async () => {
    console.log('Database connection successful');
    
    try {
      // Clear existing books
      await Book.deleteMany({});
      console.log('Cleared existing books');
      
      // Insert books from db.json
      const booksToInsert = booksData.map(book => ({
        title: book.title,
        author: book.author
      }));
      
      await Book.insertMany(booksToInsert);
      console.log(`Successfully imported ${booksToInsert.length} books`);
      
      // Verify the import
      const count = await Book.countDocuments();
      console.log(`Total books in database: ${count}`);
      
      process.exit(0);
    } catch (error) {
      console.error('Error importing books:', error);
      process.exit(1);
    }
  })
  .catch((err) => {
    console.log('Database connection error: ' + err);
    console.log('Make sure MongoDB is running: mongod or brew services start mongodb-community');
    process.exit(1);
  });
