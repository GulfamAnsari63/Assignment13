const { MongoClient } = require('mongodb');
require('dotenv').config();

const client = new MongoClient(process.env.MONGO_URI);
let db = null;

async function connectMongoDB() {
  // If already connected, return the existing DB instance
  if (db) return db;

  try {
    await client.connect();
    db = client.db(process.env.MONGO_DATABASE);
    console.log('Connected to MongoDB successfully.');
    return db;
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    throw error;
  }
}

// Function to safely close the client when server shuts down
async function closeMongoDB() {
  await client.close();
  console.log('MongoDB connection closed.');
}

module.exports = { connectMongoDB, closeMongoDB };