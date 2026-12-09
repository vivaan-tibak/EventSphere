
const express = require('express')
const router = express.Router()

const {
  createBooking,
  getMyBookings,
} = require('../controllers/bookingController')

const { protect } = require('../middleware/authMiddleware')

// Create a booking (logged-in users only)
router.post('/', protect, createBooking)

// Get my bookings (logged-in users only)
router.get('/my', protect, getMyBookings)

module.exports = router
