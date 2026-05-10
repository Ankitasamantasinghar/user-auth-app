// config/database.js
// This file handles the connection to MongoDB using Mongoose

const mongoose = require('mongoose');

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect to MongoDB (replace with your actual MongoDB connection string)
    // For local MongoDB: 'mongodb://localhost:27017/userauth'
    // For MongoDB Atlas: 'mongodb+srv://username:password@cluster.mongodb.net/userauth'
    const conn = await mongoose.connect('mongodb://localhost:27017/userauth', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1); // Exit the process if connection fails
  }
};

module.exports = connectDB;