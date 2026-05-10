// models/User.js
// This file defines the User model/schema for MongoDB using Mongoose

const mongoose = require('mongoose');

// Define the User schema
const userSchema = new mongoose.Schema({
  // Username field - must be unique and required
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true, // Remove whitespace
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [50, 'Username cannot exceed 50 characters']
  },

  // Email field - must be unique and required
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true, // Convert to lowercase
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },

  // Password field - will be hashed before saving
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },

  // Date when the user was created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create the User model from the schema
const User = mongoose.model('User', userSchema);

module.exports = User;