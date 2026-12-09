
const express = require('express')
const router = express.Router()

const {
  registerUser,
  loginUser,
} = require('../controllers/userController')

const { protect } = require('../middleware/authMiddleware')
const {
  authorizeRoles,
} = require('../middleware/roleMiddleware')

// Register user
router.post('/register', registerUser)

// Login user
router.post('/login', loginUser)

// Get logged-in user profile
router.get('/profile', protect, (req, res) => {
  res.status(200).json({
    message: 'User profile fetched successfully',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  })
})

// Attendee-only route
router.get(
  '/attendee-dashboard',
  protect,
  authorizeRoles('attendee'),
  (req, res) => {
    res.status(200).json({
      message: 'Welcome to the Attendee Dashboard!',
      user: req.user.name,
    })
  }
)

// Organizer-only route
router.get(
  '/organizer-dashboard',
  protect,
  authorizeRoles('organizer'),
  (req, res) => {
    res.status(200).json({
      message: 'Welcome to the Organizer Dashboard!',
      user: req.user.name,
    })
  }
)

// Admin-only route
router.get(
  '/admin-dashboard',
  protect,
  authorizeRoles('admin'),
  (req, res) => {
    res.status(200).json({
      message: 'Welcome to the Admin Dashboard!',
      user: req.user.name,
    })
  }
)

module.exports = router
