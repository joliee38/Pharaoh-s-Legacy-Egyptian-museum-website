const User = require("../models/User");
const Booking = require("../models/Booking");

// Get User Dashboard
const getDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("name email role");

    const totalBookings = await Booking.countDocuments({
      user: req.user._id
    });

    const activeBookings = await Booking.countDocuments({
      user: req.user._id,
      status: { $ne: "cancelled" }
    });

    const cancelledBookings = await Booking.countDocuments({
      user: req.user._id,
      status: "cancelled"
    });

    const totalFavorites = req.user.favorites.length;

    res.status(200).json({
      success: true,
      data: {
        user,
        totalBookings,
        activeBookings,
        cancelledBookings,
        totalFavorites
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getDashboard };