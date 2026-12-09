
const Event = require('../models/Event')

// Create a new event
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      banner,
      venue,
      location,
      startDate,
      endDate,
      ticketPrice,
      totalTickets,
    } = req.body

    if (
      !title ||
      !description ||
      !category ||
      !venue ||
      !location ||
      !startDate ||
      !endDate ||
      ticketPrice === undefined ||
      totalTickets === undefined
    ) {
      return res.status(400).json({
        message: 'Please provide all required event details',
      })
    }

    if (
      !Number.isFinite(Number(ticketPrice)) ||
      Number(ticketPrice) < 0
    ) {
      return res.status(400).json({
        message: 'Ticket price must be a valid non-negative number',
      })
    }

    if (
      !Number.isInteger(Number(totalTickets)) ||
      Number(totalTickets) < 1
    ) {
      return res.status(400).json({
        message: 'Total tickets must be a positive whole number',
      })
    }

    const parsedStartDate = new Date(startDate)
    const parsedEndDate = new Date(endDate)

    if (
      Number.isNaN(parsedStartDate.getTime()) ||
      Number.isNaN(parsedEndDate.getTime()) ||
      parsedEndDate <= parsedStartDate
    ) {
      return res.status(400).json({
        message: 'Please provide valid event dates',
      })
    }

    const event = await Event.create({
      title,
      description,
      category,
      banner,
      organizer: req.user._id,
      venue,
      location,
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      ticketPrice: Number(ticketPrice),
      totalTickets: Number(totalTickets),
      availableTickets: Number(totalTickets),
    })

    res.status(201).json({
      message: 'Event created successfully',
      event,
    })
  } catch (error) {
    console.error('Create event error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while creating the event',
    })
  }
}

// Get all published events
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({
      status: 'published',
    })
      .populate('organizer', 'name email')
      .sort({ startDate: 1 })

    res.status(200).json({
      count: events.length,
      events,
    })
  } catch (error) {
    console.error('Get events error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while fetching events',
    })
  }
}

// Get a single event
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('organizer', 'name email')

    if (!event || event.status !== 'published') {
      return res.status(404).json({
        message: 'Event not found',
      })
    }

    res.status(200).json({
      event,
    })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid event ID',
      })
    }

    console.error('Get event error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while fetching the event',
    })
  }
}

// Update an existing event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        message: 'Event not found',
      })
    }

    // Only the event organizer or an admin can update it
    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'You are not allowed to update this event',
      })
    }
    const soldTickets = event.totalTickets - event.availableTickets

    const allowedFields = [
      'title',
      'description',
      'category',
      'banner',
      'venue',
      'location',
      'startDate',
      'endDate',
      'ticketPrice',
      'totalTickets',
      'status',
    ]

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field]
      }
    })

    if (event.ticketPrice < 0) {
      return res.status(400).json({
        message: 'Ticket price cannot be negative',
      })
    }

   if (
  !Number.isInteger(event.totalTickets) ||
  event.totalTickets < 1 ||
  event.totalTickets < soldTickets
) {
  return res.status(400).json({
    message: 'Total tickets cannot be less than tickets already sold',
  })
}

event.availableTickets = event.totalTickets - soldTickets

    if (event.endDate <= event.startDate) {
      return res.status(400).json({
        message: 'End date must be after start date',
      })
    }

    await event.save()

    res.status(200).json({
      message: 'Event updated successfully',
      event,
    })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid event ID or event details',
      })
    }

    console.error('Update event error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while updating the event',
    })
  }
}


// Delete an existing event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        message: 'Event not found',
      })
    }

    // Only the event organizer or an admin can delete it
    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: 'You are not allowed to delete this event',
      })
    }

    await event.deleteOne()

    res.status(200).json({
      message: 'Event deleted successfully',
    })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid event ID',
      })
    }

    console.error('Delete event error:', error.message)

    res.status(500).json({
      message: 'Something went wrong while deleting the event',
    })
  }
}

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
}