
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/public/Home'
import ExploreEvents from './pages/public/ExploreEvents'
import EventDetails from './pages/public/EventDetails'
import Booking from './pages/public/Booking'
import BookingConfirmation from './pages/public/BookingConfirmation'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<ExploreEvents />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/events/:id/book" element={<Booking />} />
        <Route
  path="/booking-confirmation"
  element={<BookingConfirmation />}
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
