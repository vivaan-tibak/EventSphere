
const Booking = require('../models/Booking')
const Event = require('../models/Event')
const mongoose = require('mongoose')

// Create a new booking
const createBooking = async (req, res) => {
  try {
    const { eventId, quantity } = req.body

    if (!eventId || !mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        message: 'Please provide a valid event ID',
      })
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return res.status(400).json({
        message: 'Please provide a valid ticket quantity',
      })
    }

    // Find a published event and reserve available tickets
    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        status: 'published',
        availableTickets: { $gte: quantity },
      },
      {
        $inc: { availableTickets: -quantity },
      },
      {
        new: true,
      }
    )

    if (!event) {
      return res.status(400).json({
        message: 'Event not found or not enough tickets available',
      })
    }

    const totalAmount = event.ticketPrice * quantity

    const booking = await Booking.create({
      bookingReference: `ES-${Date.now()}-${Math.floor(
        Math.random() * 10000
      )}`,
      user: req.user._id,
      event: event._id,
      quantity,
      totalAmount,
      paymentStatus: 'pending',
      bookingStatus: 'confirmed',
    })

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    })
  } catch (error) {
    console.error('Create booking error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while creating the booking',
    })
  }
}

// Get bookings of the logged-in user
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate('event', 'title category location startDate banner')
      .sort({ createdAt: -1 })

    res.status(200).json({
      count: bookings.length,
      bookings,
    })
  } catch (error) {
    console.error('Get bookings error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while fetching bookings',
    })
  }
}

module.exports = {
  createBooking,
  getMyBookings,
}
