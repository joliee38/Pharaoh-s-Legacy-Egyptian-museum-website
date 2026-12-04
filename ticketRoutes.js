
const express = require("express");
const router = express.Router();

const {
  getTickets,
  createTicket,
  updateTicket,
  deleteTicket
} = require("../controllers/ticketController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Get all ticket fares
router.get("/", getTickets);

// Create ticket fare
router.post("/", protect, authorize("admin"), createTicket);

// Update ticket fare
router.put("/:id", protect, authorize("admin"), updateTicket);

// Delete ticket fare
router.delete("/:id", protect, authorize("admin"), deleteTicket);

module.exports = router;

