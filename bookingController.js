
const Booking = require("../models/Booking");
const Ticket = require("../models/Ticket");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { ticket, quantity, visitDate } = req.body;

    if (!ticket || !quantity || !visitDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide ticket, quantity and visit date"
      });
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer"
      });
    }

    const selectedDate = new Date(visitDate);

    if (isNaN(selectedDate.getTime()) || selectedDate < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid future visit date"
      });
    }

    const ticketData = await Ticket.findOne({
      _id: ticket,
      isAvailable: true
    });

    if (!ticketData) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found or unavailable"
      });
    }

    const totalPrice = ticketData.price * quantity;

    const booking = await Booking.create({
      user: req.user._id,
      ticket: ticketData._id,
      quantity,
      totalPrice,
      visitDate: selectedDate
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get My Bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id
    }).populate("ticket", "type price");

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found"
      });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking already cancelled"
      });
    }

    booking.status = "cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking
};
