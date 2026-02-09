// Script to import sample inventory data into MongoDB
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const Inventory = require('./inventory.model.js');

const db = process.env.DATABASE || 'mongodb://localhost:27017/react-crud';

mongoose.connect(db)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Read sample data
    const sampleDataPath = path.join(__dirname, 'sample-inventories.json');
    const fileContent = fs.readFileSync(sampleDataPath, 'utf8');
    const lines = fileContent.trim().split('\n');
    
    // Parse each line as JSON
    const inventories = lines.map(line => {
      const data = JSON.parse(line);
      // Remove _id to let MongoDB generate new ones, or keep the existing _id
      return {
        prodname: data.prodname,
        qty: data.qty,
        price: data.price,
        status: data.status
      };
    });
    
    console.log(`\nFound ${inventories.length} inventory items to import`);
    
    // Clear existing data (optional - comment out if you want to keep existing data)
    const deleteResult = await Inventory.deleteMany({});
    console.log(`Cleared ${deleteResult.deletedCount} existing inventory items`);
    
    // Insert sample data
    const result = await Inventory.insertMany(inventories);
    console.log(`\nSuccessfully imported ${result.length} inventory items:`);
    
    result.forEach((item, index) => {
      console.log(`  ${index + 1}. ${item.prodname} - Qty: ${item.qty}, Price: $${item.price}, Status: ${item.status}`);
    });
    
    mongoose.connection.close();
    console.log('\nImport completed!');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error importing data:', err);
    process.exit(1);
  });
