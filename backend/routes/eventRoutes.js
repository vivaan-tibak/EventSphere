
const express = require('express')
const router = express.Router()

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController')

const { protect } = require('../middleware/authMiddleware')
const { authorizeRoles } = require('../middleware/roleMiddleware')

// Get all published events
router.get('/', getAllEvents)

// Update an event
router.put(
  '/:id',
  protect,
  authorizeRoles('organizer', 'admin'),
  updateEvent
)

// Delete an event
router.delete(
  '/:id',
  protect,
  authorizeRoles('organizer', 'admin'),
  deleteEvent
)

// Get a single event
router.get('/:id', getEventById)

// Create an event (Organizer or Admin only)
router.post(
  '/',
  protect,
  authorizeRoles('organizer', 'admin'),
  createEvent
)

module.exports = router
