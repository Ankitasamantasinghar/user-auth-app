// middleware/auth.js
// This middleware checks if the user is authenticated using JWT token

const jwt = require('jsonwebtoken');

// Middleware function to verify JWT token
const authenticateToken = (req, res, next) => {
  // Get the token from the Authorization header
  // Format: "Bearer <token>"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Extract token after "Bearer "

  if (!token) {
    return res.status(401).json({ message: 'Access token is required' });
  }

  // Verify the token
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }

    // Add user information to the request object
    req.user = user;
    next(); // Continue to the next middleware/route handler
  });
};

module.exports = { authenticateToken };