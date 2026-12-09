
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const userRoutes = require('./routes/userRoutes')
const eventRoutes = require('./routes/eventRoutes')
const bookingRoutes = require('./routes/bookingRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// User Routes
app.use('/api/users', userRoutes)

// Event Routes
app.use('/api/events', eventRoutes)

// Booking Routes
app.use('/api/bookings', bookingRoutes)

// Test route
app.get('/', (req, res) => {
  res.send('Welcome to EventSphere Backend! 🚀')
})

// Start server after connecting to MongoDB
const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`EventSphere server is running on port ${PORT}`)
  })
}

startServer()
