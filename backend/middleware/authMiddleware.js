
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// Protect routes and verify logged-in users
const protect = async (req, res, next) => {
  try {
    let token

    // Check authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1]
    }

    if (!token) {
      return res.status(401).json({
        message: 'Not authorized. Please log in.',
      })
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Find user from database
    const user = await User.findById(decoded.id).select('-password')

    if (!user || !user.isActive) {
      return res.status(401).json({
        message: 'User not found or account is inactive',
      })
    }

    // Attach user information to request
    req.user = user

    next()
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token',
    })
  }
}

module.exports = { protect }
