const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  cancelBooking
} = require("../controllers/BookingController");

const { protect } = require("../middleware/authMiddleware");

// Create Booking
router.post("/", protect, createBooking);

// Get My Bookings
router.get("/my-bookings", protect, getMyBookings);

// Cancel Booking
router.patch("/:id/cancel", protect, cancelBooking);

module.exports = router;