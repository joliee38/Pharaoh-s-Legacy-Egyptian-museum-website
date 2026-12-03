
const express = require("express");
const router = express.Router();

const {
  getPharaohs,
  getPharaohById,
  createPharaoh,
  updatePharaoh,
  deletePharaoh
} = require("../controllers/pharaohController");

const {
  protect,
  authorize
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getPharaohs);
router.get("/:id", getPharaohById);

// Admin and Staff routes
router.post("/", protect, authorize("admin", "staff"), createPharaoh);
router.put("/:id", protect, authorize("admin", "staff"), updatePharaoh);

// Admin only
router.delete("/:id", protect, authorize("admin"), deletePharaoh);

module.exports = router;
