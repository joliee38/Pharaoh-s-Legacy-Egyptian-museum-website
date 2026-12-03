
const Pharaoh = require("../models/Pharaoh");

// GET Pharaohs with search and pagination
const getPharaohs = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const filter = { isPublished: true };

    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { dynasty: { $regex: req.query.search, $options: "i" } }
      ];
    }

    const [pharaohs, total] = await Promise.all([
      Pharaoh.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
      Pharaoh.countDocuments(filter)
    ]);

    res.json({
      success: true,
      count: pharaohs.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: pharaohs
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET one Pharaoh
const getPharaohById = async (req, res) => {
  try {
    const pharaoh = await Pharaoh.findOne({
      _id: req.params.id,
      isPublished: true
    });

    if (!pharaoh) {
      return res.status(404).json({
        success: false,
        message: "Pharaoh not found"
      });
    }

    res.json({ success: true, data: pharaoh });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid Pharaoh ID"
    });
  }
};

// CREATE
const createPharaoh = async (req, res) => {
  try {
    const { name, dynasty, description } = req.body;

    if (!name || !dynasty || !description) {
      return res.status(400).json({
        success: false,
        message: "Name, dynasty and description are required"
      });
    }

    const pharaoh = await Pharaoh.create(req.body);

    res.status(201).json({
      success: true,
      message: "Pharaoh created successfully",
      data: pharaoh
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// UPDATE
const updatePharaoh = async (req, res) => {
  try {
    const { _id, __v, createdAt, updatedAt, ...updates } = req.body;

    const pharaoh = await Pharaoh.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!pharaoh) {
      return res.status(404).json({
        success: false,
        message: "Pharaoh not found"
      });
    }

    res.json({
      success: true,
      message: "Pharaoh updated successfully",
      data: pharaoh
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// SOFT DELETE
const deletePharaoh = async (req, res) => {
  try {
    const pharaoh = await Pharaoh.findByIdAndUpdate(
      req.params.id,
      { isPublished: false },
      { new: true }
    );

    if (!pharaoh) {
      return res.status(404).json({
        success: false,
        message: "Pharaoh not found"
      });
    }

    res.json({
      success: true,
      message: "Pharaoh unpublished successfully"
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  getPharaohs,
  getPharaohById,
  createPharaoh,
  updatePharaoh,
  deletePharaoh
};
